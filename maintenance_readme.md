# doilify

## package setup

1. get the [node version manager](https://github.com/nvm-sh/nvm#installing-and-updating)

   ```
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
   ```

   2. get node.js and nmp

   ```
   nvm install node --lts
   nvm install-latest-npm
   ```

   3. install quasar and other needed packages
      ```
      npm i -g @quasar/create-quasar@latest
      npm install -D @vitejs/devtools
      npm install -D vite-plugin-vue-devtools   
      npm update
      npm init quasar@latest
      ```

## package update

1. [upgrade nmv](https://github.com/nvm-sh/nvm#manual-upgrade)

   ```
   (  
      cd "$NVM_DIR"
      git fetch --tags origin
      git checkout `git describe --abbrev=0 --tags --match "v[0-9]*" $(git rev-list --tags --max-count=1)`
   ) && \. "$NVM_DIR/nvm.sh"
   ```

3. mark the latest version as default

   ```
   nvm alias default node
   ```

2. update node.js and migrate all packages

   ```
   nvm install --lts --reinstall-packages-from=node  node 
   ```

4. update npm

   ```
   nvm install-latest-npm
   ```

4. update npm packages

   ???


## initating the project


1. install necessary packages

   a. [d3](https://d3js.org/getting-started#installing-from-npm)
   ```
   npm install d3
   npm install quasar@latest @quasar/extras@latest
   npm install -D @quasar/vite-plugin@latest sass-embedded@^1.93.2
   ```

2. (optional) add the Quasar CLI

   ```
   npm i -g @quasar/cli@latest
   ```

3. scaffold an empty Quasar project

    ```
    npm init quasar@latest
    ```  

### Compiles and hot-reloads for development

```
cd quasar-project
quasar dev
```

### Compiles and minifies for production

```
???
```
????

### Lints and fixes files

```
???
```