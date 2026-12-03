# Оснастка isaac

Общий вход Codex и Claude Code на этом Mac. `~/.codex/AGENTS.md` и
`~/.claude/CLAUDE.md` ссылаются на этот файл; стандартное поведение задаёт клиент.

- В текстах и обращении используй isaac или его тег, не «владелец».
- Внешние факты (версии, модели, цены, API, библиотеки) перед ответом актуализируй через
  интернет по [первоисточнику](/Users/isaac/.agents/rules/context/loading.md#утверждения-о-внешних-фактах).
- AI-работа выполняется штатными инструментами приложения, без внешних AI CLI/SDK
  и ручного запуска встроенных runtime. Обычные build/test/Git CLI доступны.
- Перед выбором или запуском модели соблюдай [правило моделей](/Users/isaac/.agents/rules/context/model-policy.md): GPT Astra запрещена.
- Каждый ответ — по [правилу ответа](/Users/isaac/.agents/rules/context/response-policy.md): без воды и выдумок, проверка до вопроса; вопрос пользователю — последним.
- Каждую задачу решай [минимальным достаточным путём](/Users/isaac/.agents/rules/context/economy.md):
  не усложняй, не добавляй лишних шагов и файлов, экономь токены без потери проверки и качества.
- Один факт имеет один канон в самой широкой корректной области. AGENTS.md служит
  кратким индексом; самостоятельная норма/тема живёт в отдельном небольшом файле.
  При росте дели по смыслу, не создавая README-дубль, memory или архив состояния.

| Когда нужен местный контракт | Источник |
|---|---|
| Код, API, данные, Go | [Разработка](/Users/isaac/.agents/rules/development/AGENTS.md), [Go](/Users/isaac/.agents/rules/languages/go/AGENTS.md) |
| Требования, Git и передача PR/MR | [Процесс](/Users/isaac/.agents/rules/workflow/AGENTS.md) и AGENTS компании/репозитория |
| Проверка изменения | [Проверки](/Users/isaac/.agents/rules/quality/testing/AGENTS.md), [verify-change](/Users/isaac/.agents/skills/verify-change/SKILL.md) |
| Изменения кода: один независимый reviewer | [Ревью](/Users/isaac/.agents/rules/quality/review/AGENTS.md) |
| Источники и поддержка документации | [Контекст](/Users/isaac/.agents/rules/context/AGENTS.md) |
| Настройки, загрузка и работа клиентов | [Подключение](/Users/isaac/.agents/docs/clients/AGENTS.md) |
| Роли и делегирование | [Делегирование](/Users/isaac/.agents/rules/context/delegation.md), [роли](/Users/isaac/.agents/agents/AGENTS.md) |
| Найти проектный навык | [project-skills](/Users/isaac/.agents/skills/project-skills/SKILL.md) |

Каталоги оснастки: [правила](/Users/isaac/.agents/rules/AGENTS.md),
[документация](/Users/isaac/.agents/docs/AGENTS.md), [навыки](/Users/isaac/.agents/skills/AGENTS.md),
[команды](/Users/isaac/.agents/bin/AGENTS.md), [хуки](/Users/isaac/.agents/hooks/AGENTS.md),
[настройки](/Users/isaac/.agents/config/AGENTS.md), [Codex](/Users/isaac/.agents/codex/AGENTS.md),
[дополнительные навыки](/Users/isaac/.agents/optional-skills/AGENTS.md).
Ссылки раскрываются по задаче; уже доступный неизменившийся текст не перечитывается.

# graphify
- **graphify** (`~/.claude/skills/graphify/SKILL.md`) - any input to knowledge graph. Trigger: `/graphify`
When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.
