/**
 * Exhaustive PascalCase enum-like map of skill categories.
 */
export const SkillCategory = {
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
} as const;

export type SkillCategory = typeof SkillCategory;
export type SkillCategoryKey = keyof SkillCategory;
export type SkillCategoryValue = ValuesFromConst<SkillCategory>;

/**
 * Single source of truth for all skills grouped by category.
 */
export const SkillsByCategory = {
  [SkillCategory.Language]: {
    Spanish: 'spanish',
    English: 'english',
  },
  [SkillCategory.Frontend]: {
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
  [SkillCategory.Backend]: {
    Nodejs: 'nodejs',
    Nestjs: 'nestjs',
    Express: 'express',
    Python: 'python',
    Java: 'java',
    Php: 'php',
    Symfony: 'symfony',
  },
  [SkillCategory.Testing]: {
    Qunit: 'qunit',
    Msw: 'msw',
    Jest: 'jest',
    Jasmine: 'jasmine',
    Mocha: 'mocha',
  },
  [SkillCategory.ToolingAndVcs]: {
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
  [SkillCategory.DevopsAndSystems]: {
    Docker: 'docker',
    AwsLambdaS3Ec2: 'awsLambdaS3Ec2',
    Linux: 'linux',
    Macos: 'macos',
    Jenkins: 'jenkins',
    Windows: 'windows',
    ShellScript: 'shellScript',
    Ssh: 'ssh',
  },
  [SkillCategory.ApisAndDataFormats]: {
    RestApi: 'restApi',
    Swagger: 'swagger',
    Postman: 'postman',
    Json: 'json',
  },
  [SkillCategory.ManagementAndStrategy]: {
    Jira: 'jira',
    Scrum: 'scrum',
    AnalyticsGtmDtm: 'analyticsGtmDtm',
    Lean: 'lean',
    SoftwareArchitecture: 'softwareArchitecture',
    TechnicalDocumentation: 'technicalDocumentation',
  },
  [SkillCategory.Ia]: {
    Webmcp: 'webmcp',
  },
  [SkillCategory.DatabasesAndSearch]: {
    Mongodb: 'mongodb',
    Sql: 'sql',
    ApacheSolr: 'apacheSolr',
    Elasticsearch: 'elasticsearch',
    Kibana: 'kibana',
  },
  [SkillCategory.Design]: {
    Illustrator: 'illustrator',
    Photoshop: 'photoshop',
    Fireworks: 'fireworks',
    Gimp: 'gimp',
    AdobeFlashActionscript: 'adobeFlashActionscript',
  },
} as const satisfies Record<SkillCategoryValue, Record<string, string>>;

export type SkillsByCategory = typeof SkillsByCategory;
export type SkillsByCategoryKey = keyof SkillsByCategory;
export type SkillsByCategoryValue = ValuesFromConst<SkillsByCategory>;

/**
 * Flat enum-like map of all individual skills.
 */
export const Skill = {
  ...SkillsByCategory.language,
  ...SkillsByCategory.frontend,
  ...SkillsByCategory.backend,
  ...SkillsByCategory.testing,
  ...SkillsByCategory.toolingAndVcs,
  ...SkillsByCategory.devopsAndSystems,
  ...SkillsByCategory.apisAndDataFormats,
  ...SkillsByCategory.managementAndStrategy,
  ...SkillsByCategory.ia,
  ...SkillsByCategory.databasesAndSearch,
  ...SkillsByCategory.design,
} as const;

export type Skill = typeof Skill;
export type SkillKey = keyof Skill;
export type SkillValue = ValuesFromConst<Skill>;
