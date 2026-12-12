/**
 * Exhaustive PascalCase enum-like map validated against Skill keys.
 */
export const SkillType = {
  Language: 'language',
  Frontend: 'frontend',
  Backend: 'backend',
  Testing: 'testing',
  ToolingAndVcs: 'toolingAndVcs',
  DevopsAndSystems: 'devopsAndSystems',
  ApisAndDataFormats: 'apisAndDataFormats',
  ManagementAndStrategy: 'managementAndStrategy',
  Ia: 'ia',
  DatabasesAndSearch: 'databasesAndSearch',
  Design: 'design',
} as const satisfies { [K in SkillKey as Capitalize<K>]: K };

export type SkillType = typeof SkillType;
export type SkillTypeKey = keyof SkillType;
export type SkillTypeValue = ValuesFromConst<SkillType>;

/**
 * Single source of truth for all skills grouped by category.
 */
export const Skill = {
  language: {
    English: 'english',
  },
  frontend: {
    Typescript: 'typescript',
    Javascript: 'javascript',
    Ember: 'ember',
    ReduxAndContextApi: 'reduxAndContextApi',
    D3: 'd3',
    Html: 'html',
    Css: 'css',
    Sass: 'sass',
    Tailwind: 'tailwind',
    FunctionalProgramming: 'functionalProgramming',
    Nextjs: 'nextjs',
    React: 'react',
    Primereact: 'primereact',
    Rxjs: 'rxjs',
    Angularjs: 'angularjs',
    Bootstrap: 'bootstrap',
    Konva: 'konva',
    Less: 'less',
    Angular: 'angular',
    Jquery: 'jquery',
    Foundation: 'foundation',
    Riot: 'riot',
    Coffeescript: 'coffeescript',
    Twig: 'twig',
    Blade: 'blade',
    Smarty: 'smarty',
    Handlebars: 'handlebars',
  },
  backend: {
    Nodejs: 'nodejs',
    Nestjs: 'nestjs',
    Express: 'express',
    Python: 'python',
    Java: 'java',
    Php: 'php',
    Symfony: 'symfony',
  },
  testing: {
    Qunit: 'qunit',
    Msw: 'msw',
    Jest: 'jest',
    Jasmine: 'jasmine',
    Mocha: 'mocha',
  },
  toolingAndVcs: {
    Prettier: 'prettier',
    Eslint: 'eslint',
    Github: 'github',
    Npm: 'npm',
    Requirejs: 'requirejs',
    Grunt: 'grunt',
    Gulp: 'gulp',
    Webpack: 'webpack',
    Mercurial: 'mercurial',
    Bower: 'bower',
    Composer: 'composer',
  },
  devopsAndSystems: {
    Docker: 'docker',
    AwsLambdaS3Ec2: 'awsLambdaS3Ec2',
    Linux: 'linux',
    Macos: 'macos',
    Jenkins: 'jenkins',
    Windows: 'windows',
    ShellScript: 'shellScript',
    Ssh: 'ssh',
  },
  apisAndDataFormats: {
    RestApi: 'restApi',
    Swagger: 'swagger',
    Postman: 'postman',
    Json: 'json',
  },
  managementAndStrategy: {
    Jira: 'jira',
    Scrum: 'scrum',
    AnaliticaGtmDtm: 'analiticaGtmDtm',
    Lean: 'lean',
    SoftwareArchitecture: 'softwareArchitecture',
    TechnicalDocumentation: 'technicalDocumentation',
  },
  ia: {
    Webmcp: 'webmcp',
  },
  databasesAndSearch: {
    Mongodb: 'mongodb',
    Sql: 'sql',
    ApacheSolr: 'apacheSolr',
    Elasticsearch: 'elasticsearch',
    Kibana: 'kibana',
  },
  design: {
    Illustrator: 'illustrator',
    Photoshop: 'photoshop',
    Fireworks: 'fireworks',
    Gimp: 'gimp',
    AdobeFlashActionscript: 'adobeFlashActionscript',
  },
} as const;

export type Skill = typeof Skill;
export type SkillKey = keyof Skill;
export type SkillValue = ValuesFromConst<SkillKey>;

/**
 * Individual category exports (backwards compatibility).
 */
export const {
  language: Language,
  frontend: Frontend,
  backend: Backend,
  testing: Testing,
  toolingAndVcs: ToolingAndVcs,
  devopsAndSystems: DevopsAndSystems,
  apisAndDataFormats: ApisAndDataFormats,
  managementAndStrategy: ManagementAndStrategy,
  ia: Ia,
  databasesAndSearch: DatabasesAndSearch,
  design: Design,
} = Skill;
