# FSD draft

This folder contains a separate draft of the project migrated to Feature-Sliced Design.

Goals:
- keep the current app in src/ untouched
- prepare a clean target architecture in fsd/src
- migrate screen by screen instead of rewriting everything at once

Layers:
- pages - route-level entry points
- widgets - large screen blocks and layout pieces
- features - user scenarios and actions
- entities - domain models, types, mocks, mappers
- shared - theme, ui-kit, icons, utilities, generic types
