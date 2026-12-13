# Example plugin of level ui

Template for a plugin without server code whose client part runs inside the Fream client. The jar contains
`fream-plugin.properties` with `type=client` and the folder `fream-client/` with `plugin.json` and `ui.js`. Every
file is commented. The documentation explains the level in the chapter "Plugins", page "Levels ui and native".

Level ui has the full access of the client. The server loads it when it is signed by a trusted key or confirmed by the admin.

## Contents

| File | Shows |
|---|---|
| `fream-plugin.properties` | Manifest of a plugin without server code |
| `fream-client/plugin.json` | Level `ui` and the module `ui.js` |
| `fream-client/ui.js` | Areas, a page replacement, a notification interceptor, a navigation entry and a device setting |

## Use as a template

1. Copy or fork this repository. `fream.version` in `pom.xml` is the server version the plugin is built for.
2. Change `artifactId` in `pom.xml`.
3. Set a new id in `fream-plugin.properties`.
4. Change `title` in `fream-client/plugin.json`.

## Build and sign

Needs `fream-plugin-api` in the version `fream.version` of `pom.xml`: until it is in the package registry, run
`./mvnw install -DskipTests` once in `fream-backend` (cloned next to this repository). Signing is optional, without a
signature the admin confirms the jar in the plugin menu.

```bash
./mvnw package
java -cp ../fream-backend/fream-plugin-api/target/fream-plugin-api-<version>.jar org.fream.plugin.tools.PluginSigner \
  sign target/fream-example-ui-plugin-<version>.jar <key>.key <key>.pub
```
