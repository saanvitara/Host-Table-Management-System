-- ── Create database ────────────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS table_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE table_management;

-- ── Tables ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tables (
    id           INT            NOT NULL AUTO_INCREMENT,
    table_number VARCHAR(10)    NOT NULL,
    capacity     INT            NOT NULL,
    table_type   ENUM('standard','vip','patio','bar')                      NOT NULL DEFAULT 'standard',
    section      ENUM('indoor','outdoor','bar','patio')                    NOT NULL DEFAULT 'indoor',
    status       ENUM('available','occupied','reserved','cleaning')        NOT NULL DEFAULT 'available',
    x_position   INT            NOT NULL DEFAULT 0,
    y_position   INT            NOT NULL DEFAULT 0,
    notes        VARCHAR(255)   DEFAULT NULL,
    shape        ENUM('rectangle','circle')                                DEFAULT 'rectangle',
    created_at   TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_table_number (table_number)
);

-- ── Seed data (mirrors mock-data.ts) ─────────────────────────────────────────
INSERT INTO tables
    (id, table_number, capacity, table_type, section, status, x_position, y_position, notes, shape)
VALUES
  -- Main Dining (Indoor)
  (1,  'T01', 2, 'standard', 'indoor',  'available', 60,  80,  NULL,               'circle'),
  (2,  'T02', 2, 'standard', 'indoor',  'occupied',  160, 80,  NULL,               'circle'),
  (3,  'T03', 4, 'standard', 'indoor',  'available', 260, 80,  'Near entrance',    'rectangle'),
  (4,  'T04', 4, 'standard', 'indoor',  'reserved',  380, 80,  NULL,               'rectangle'),
  (5,  'T05', 6, 'standard', 'indoor',  'available', 520, 80,  NULL,               'rectangle'),
  -- Second Row
  (6,  'T06', 2, 'standard', 'indoor',  'cleaning',  60,  180, NULL,               'circle'),
  (7,  'T07', 4, 'standard', 'indoor',  'occupied',  160, 180, NULL,               'rectangle'),
  (8,  'T08', 4, 'standard', 'indoor',  'available', 280, 180, 'Window seat',      'rectangle'),
  (9,  'T09', 6, 'standard', 'indoor',  'occupied',  420, 180, NULL,               'rectangle'),
  (10, 'T10', 8, 'standard', 'indoor',  'reserved',  580, 180, NULL,               'rectangle'),
  -- VIP Section
  (11, 'V01', 4, 'vip',      'indoor',  'available', 60,  310, 'Private booth',    'rectangle'),
  (12, 'V02', 6, 'vip',      'indoor',  'occupied',  200, 310, 'Corner VIP',       'rectangle'),
  (13, 'V03', 8, 'vip',      'indoor',  'reserved',  380, 310, 'Large party booth','rectangle'),
  -- Bar Area
  (14, 'B01', 2, 'bar',      'bar',     'occupied',  580, 290, NULL,               'circle'),
  (15, 'B02', 2, 'bar',      'bar',     'available', 660, 290, NULL,               'circle'),
  (16, 'B03', 2, 'bar',      'bar',     'available', 620, 360, NULL,               'circle'),
  -- Patio Section
  (17, 'P01', 4, 'patio',    'patio',   'available', 60,  440, 'Umbrella',         'rectangle'),
  (18, 'P02', 4, 'patio',    'patio',   'occupied',  180, 440, NULL,               'rectangle'),
  (19, 'P03', 6, 'patio',    'patio',   'cleaning',  320, 440, 'Garden view',      'rectangle'),
  (20, 'P04', 2, 'patio',    'patio',   'available', 480, 440, NULL,               'circle'),
  (21, 'P05', 2, 'patio',    'patio',   'reserved',  560, 440, NULL,               'circle')
ON DUPLICATE KEY UPDATE id = id;  -- idempotent re-run
