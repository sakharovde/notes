# notes

Git-native визуальное рабочее пространство для Markdown-документации и AI-assisted workflow.

## Идея проекта

`notes` — это local-first Markdown редактор для инженеров, инфраструктурных команд и ведения технической документации.

Цель проекта — объединить:

- обычные Markdown-файлы
- настоящие Git-репозитории
- визуальное редактирование
- AI-assisted workflow
- connector-based архитектуру
- local-first подход

без vendor lock-in и proprietary форматов.

`notes` — это НЕ:
- PKM/"second brain" система
- клон Notion
- database-centric workspace
- закрытая облачная платформа

Проект сфокусирован на:
- инженерной документации
- архитектурных заметках
- runbook'ах
- ADR
- инфраструктурной документации
- AI-assisted работе с knowledge base внутри Git-репозиториев

---

# Основные принципы

## Настоящие Markdown-файлы

Markdown является source of truth.

Приложение не должно создавать:
- proprietary document formats
- скрытое состояние редактора
- нестандартные форматы хранения

Файлы должны оставаться совместимыми с:
- GitHub
- VS Code
- WebStorm
- Typora
- Obsidian
- terminal editors
- любыми Markdown-инструментами

---

## Git-native подход

Git-репозитории являются основой системы.

Приложение должно естественно работать с:
- ветками
- коммитами
- pull request
- diff
- worktree
- self-hosted Git providers

Git — это не формат экспорта, а основная модель хранения данных.

---

## Connector-based архитектура

Приложение строится вокруг коннекторов.

UI не должен знать:
- GitHub API
- GitLab API
- Bitbucket API
- детали файловой системы
- детали синхронизации

Всё взаимодействие должно идти через абстракции.

Примеры коннекторов:
- GitHub connector
- GitLab connector
- Bitbucket connector
- local filesystem connector
- AI connector
- sync connector

---

## Frontend-first архитектура

Приложение должно работать без backend.

Аутентификация на первом этапе:
- personal access token
- локальное session storage

Архитектура должна поддерживать:
- web mode
- desktop mode
- self-hosted Git providers
- VPN-only environments

---

## Local-first mindset

Пользователь должен полностью владеть своими файлами.

Приложение должно поддерживать:
- локальные репозитории
- offline workflow
- desktop transport
- Git worktree
- local filesystem access

---

## AI-native workflow

AI должен быть встроен как core feature.

Примеры:
- rewrite sections
- summarize documents
- generate ADR
- update runbook
- generate diagrams
- analyze repository documentation
- detect inconsistencies

AI должен работать безопасно через:
- isolated workspace
- отдельные ветки
- diff
- review workflow

AI никогда не должен молча изменять пользовательские данные.

---

# Архитектура

## Планируемая структура

```text
apps/
  web/

packages/
  core/
  connectors/
  editor/
  ui/
  ai/
```

---

## Основные слои

### UI Layer

Отвечает только за:
- rendering
- interaction
- editor experience

UI не должен напрямую обращаться к provider API.

---

### Connector Layer

Отвечает за:
- Git providers
- filesystem access
- synchronization
- transport abstraction

Планируемые коннекторы:
- GitHub
- GitLab
- Bitbucket
- local filesystem
- worktree
- desktop transport

---

### Editor Layer

Отвечает за:
- визуальное редактирование
- Markdown serialization
- Markdown parsing
- editor state
- rich text behavior

---

### Core Layer

Отвечает за:
- document abstractions
- workspace abstractions
- domain models
- shared types

---

# Планируемые возможности

## MVP

- GitHub connector
- выбор репозитория
- дерево Markdown-файлов
- визуальный Markdown editor
- сохранение и commit изменений
- branch-aware editing

---

## В будущем

- GitLab support
- Bitbucket support
- self-hosted providers
- Tauri desktop app
- worktree support
- AI-assisted workflow
- semantic search
- repository indexing
- PR/MR workflow
- multi-workspace support

---

# Что НЕ является целью проекта

Проект намеренно НЕ включает:
- proprietary document storage
- database-centric note systems
- realtime collaboration
- social features
- cloud lock-in
- block database systems
- замену Git workflow

---

# Технологии

- React
- TypeScript
- Vite
- Tiptap
- Zustand
- Yarn Workspaces
- Spec Kit

---

# Подход к разработке

Проект строится на:
- spec-driven development
- connector-first architecture
- clean boundaries
- local-first principles
- progressive enhancement

Архитектура должна оставаться:
- модульной
- расширяемой
- provider-agnostic
- transport-agnostic
- AI-ready

---

# Статус

Early prototype / architecture phase.
