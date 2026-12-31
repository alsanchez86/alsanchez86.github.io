/**
 * Exhaustive PascalCase enum-like map of skill categories.
 */
export const SkillCategory = {
  Language: 'language',
  Frontend: 'frontend',
  BackendAndApis: 'backendAndApis',
  Testing: 'testing',
  DevopsAndTooling: 'devopsAndTooling',
  DatabasesAndSearch: 'databasesAndSearch',
  ArchitectureAndAgile: 'architectureAndAgile',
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
    ReactAndNextjs: 'reactAndNextjs',
    ReduxAndContextApi: 'reduxAndContextApi',
    Html: 'html',
    CssSass: 'cssSass',
    Tailwind: 'tailwind',
    Bootstrap: 'bootstrap',
    Rxjs: 'rxjs',
    AngularAndAngularjs: 'angularAndAngularjs',
    D3: 'd3',
    FunctionalProgramming: 'functionalProgramming',
    Webmcp: 'webmcp',
    AnalyticsGtmDtm: 'analyticsGtmDtm',
  },
  [SkillCategory.BackendAndApis]: {
    Nodejs: 'nodejs',
    Nestjs: 'nestjs',
    Express: 'express',
    RestApiAndSwagger: 'restApiAndSwagger',
    Python: 'python',
    Java: 'java',
    Php: 'php',
    Symfony: 'symfony',
  },
  [SkillCategory.Testing]: {
    Qunit: 'qunit',
    Jest: 'jest',
    Msw: 'msw',
  },
  [SkillCategory.DevopsAndTooling]: {
    Docker: 'docker',
    AwsLambdaS3Ec2: 'awsLambdaS3Ec2',
    LinuxAndShellScript: 'linuxAndShellScript',
    Jenkins: 'jenkins',
    Github: 'github',
    Webpack: 'webpack',
    EslintAndPrettier: 'eslintAndPrettier',
  },
  [SkillCategory.DatabasesAndSearch]: {
    Sql: 'sql',
    Mongodb: 'mongodb',
    ElasticStack: 'elasticStack',
    ApacheSolr: 'apacheSolr',
  },
  [SkillCategory.ArchitectureAndAgile]: {
    SoftwareArchitecture: 'softwareArchitecture',
    TechnicalDocumentation: 'technicalDocumentation',
    AgileAndJira: 'agileAndJira',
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
  ...SkillsByCategory.backendAndApis,
  ...SkillsByCategory.testing,
  ...SkillsByCategory.devopsAndTooling,
  ...SkillsByCategory.databasesAndSearch,
  ...SkillsByCategory.architectureAndAgile,
} as const;

export type Skill = typeof Skill;
export type SkillKey = keyof Skill;
export type SkillValue = ValuesFromConst<Skill>;
