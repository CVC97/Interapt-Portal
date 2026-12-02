CREATE DATABASE IF NOT EXISTS interapt CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE interapt;

-- Replacing the per-module schema of 2026-11 (users per module, no codename): drop the old tables first.
-- Only test data was stored there (decided 2026-11-17). In phpMyAdmin:
--   DROP TABLE IF EXISTS question_attempts, page_visits, users, modules;

-- One row per learning module ('pohl', 'precession'). A module is added on its first save,
-- but only if its name is listed under 'modules' in api/config.php.
CREATE TABLE IF NOT EXISTS modules (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- One account for all modules. The course key a student registers with decides the cohort (semester), so a
-- student repeating the course next year starts a new account. The username is unique per cohort and case-
-- insensitive (collation). codename is the survey code, built in the browser from the student's answers
-- (login/codename.js); only the code itself is stored. It also confirms a login on a new device.
CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  cohort        VARCHAR(20) NOT NULL,
  username      VARCHAR(100) NOT NULL,
  codename      VARCHAR(32) NOT NULL,
  consent_at    DATETIME(3) NOT NULL,
  created_at    DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  last_active   DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY unique_user_per_cohort (cohort, username),
  KEY by_codename (codename)
);

-- One row per page visit. The unique key makes saving idempotent: a visit sent twice is stored once.
-- started_at comes from the browser, in UTC with milliseconds; received_at is the server's clock.
CREATE TABLE IF NOT EXISTS page_visits (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT NOT NULL,
  module_id   INT NOT NULL,
  route       VARCHAR(100) NOT NULL,
  subpage     VARCHAR(20),
  query       VARCHAR(255) NOT NULL DEFAULT '',
  duration_s  DECIMAL(10, 2),
  started_at  DATETIME(3) NOT NULL,
  received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_visit (user_id, module_id, route, started_at),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (module_id) REFERENCES modules(id)
);

-- One row per submitted answer, for learning questions and tests alike.
-- unit_id is the learning section or the test (e.g. 'e2-damped-oscillation-module').
-- The unique key makes saving idempotent, and as tests always use attempt_no 1
-- it also enforces their single submission.
CREATE TABLE IF NOT EXISTS question_attempts (
  id             BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id        INT NOT NULL,
  module_id      INT NOT NULL,
  kind           ENUM('learning', 'test') NOT NULL,
  unit_id        VARCHAR(100) NOT NULL,
  question_id    VARCHAR(100) NOT NULL,
  attempt_no     INT NOT NULL,
  is_correct     BOOLEAN NOT NULL,
  points_awarded INT,
  max_points     INT,
  answer         JSON,
  correct_answer JSON,
  texts          JSON,
  answered_at    DATETIME(3) NOT NULL,
  received_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_attempt (user_id, module_id, unit_id, question_id, attempt_no),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (module_id) REFERENCES modules(id)
);

-- One row per mental-effort rating (Paas's single-item 9-point scale), asked in a pop-up after a learning unit's
-- last sub-page. rating is 1..9, NULL when the student chose "Keine Angabe". shown_at/answered_at give the
-- response time for quality checks; context holds the way the unit was taken (e.g. {"flow":"learning-first"}).
-- One rating per unit and student: the unique key keeps the first answer.
CREATE TABLE IF NOT EXISTS effort_ratings (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT NOT NULL,
  module_id   INT NOT NULL,
  unit_id     VARCHAR(100) NOT NULL,
  rating      TINYINT NULL,
  shown_at    DATETIME(3) NOT NULL,
  answered_at DATETIME(3) NOT NULL,
  context     JSON,
  received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_rating (user_id, module_id, unit_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (module_id) REFERENCES modules(id)
);

-- One row per event of a marked passage (the modules' „Markierungen“): a mark is created, maybe resolved and reopened
-- (only „unklar“ marks) and maybe deleted, never edited, so the table only gets rows, like the others. The student's
-- current marks are those created and not deleted (progress/load folds the events in order). event_id and mark_id are
-- made in the browser (UUIDs), so an event sent twice is stored once. kind: 'important' („Wichtig“) or 'unclear'
-- („Unklar“), set on create; changing a mark's kind is a delete and a new mark. anchor is the passage as text,
-- formulas as TeX: {"exact": …, "prefix": …, "suffix": …, "pos": …}; prefix and suffix (up to 30 characters around
-- it) tell repeated passages apart, pos is where it starts in the page's text. kind/route/subpage/anchor are NULL
-- for the other actions.
CREATE TABLE IF NOT EXISTS mark_events (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT NOT NULL,
  module_id   INT NOT NULL,
  event_id    CHAR(36) NOT NULL,
  mark_id     CHAR(36) NOT NULL,
  action      ENUM('create', 'delete', 'resolve', 'reopen') NOT NULL,
  kind        ENUM('important', 'unclear'),
  route       VARCHAR(100),
  subpage     VARCHAR(20),
  anchor      JSON,
  event_at    DATETIME(3) NOT NULL,
  received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_mark_event (user_id, module_id, event_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (module_id) REFERENCES modules(id)
);

-- One row per view in the modules' glossary overlay (2026-12-02): a term, or the list of all terms (term NULL). A
-- view ends when the student goes back to the list, picks another term, closes the overlay, leaves the page or
-- hides the tab, so duration_s is time actually in front of it. A tab coming back with the overlay still open starts a
-- new view with resumed = 1 and the first one's source: count openings without those, reading time with them. source says how the view was reached: 'link' (a term link in the page's text), 'mark-context' (a term
-- link in „Im Text ansehen“), 'list' (a card in the list), 'button' (the Glossar button: the list) or 'back'
-- („← Alle Begriffe“: the list). searched: the search field held text (for a term from the list: when its card was
-- picked); the search text itself is never stored (no free text). route/subpage: the page the overlay was opened on.
-- event_id is made in the browser (UUID), so a view sent twice is stored once.
CREATE TABLE IF NOT EXISTS glossary_views (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT NOT NULL,
  module_id   INT NOT NULL,
  event_id    CHAR(36) NOT NULL,
  term        VARCHAR(60),
  source      ENUM('link', 'mark-context', 'list', 'button', 'back') NOT NULL,
  searched    TINYINT(1) NOT NULL DEFAULT 0,
  resumed     TINYINT(1) NOT NULL DEFAULT 0,
  route       VARCHAR(100) NOT NULL,
  subpage     VARCHAR(20),
  opened_at   DATETIME(3) NOT NULL,
  duration_s  DECIMAL(10, 2) NOT NULL,
  received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_glossary_view (user_id, module_id, event_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (module_id) REFERENCES modules(id)
);
