import {
  ApisAndDataFormats,
  Backend,
  DatabasesAndSearch,
  Design,
  DevopsAndSystems,
  Frontend,
  Ia,
  ManagementAndStrategy,
  SkillType,
  Testing,
  ToolingAndVcs,
} from '@/constants/skill';
import {
  type SkillCategory,
  SkillCategoryModel,
} from '@/models/skill-category';
import type { TKey } from '@/types/i18n';

export interface Experience {
  id: string;
  name: string;
  date: TKey;
  city: TKey;
  position: TKey;
  description: TKey;
  skillCategories: Array<SkillCategory>;
  companyLink?: string;
}

export const experiences = [
  {
    id: 'ccc',
    name: 'Copyright Clearance Center',
    date: 'cccDate',
    city: 'sevilla',
    companyLink: 'https://www.copyright.com/',
    position: 'cccPosition',
    description: 'cccDescription',
    skillCategories: [
      new SkillCategoryModel(SkillType.Frontend, [
        { name: Frontend.Typescript },
        { name: Frontend.Javascript },
        { name: Frontend.Ember },
        { name: Frontend.ReduxAndContextApi },
        { name: Frontend.D3 },
        { name: Frontend.Html },
        { name: Frontend.Css },
        { name: Frontend.Sass },
        { name: Frontend.Tailwind },
        { name: Frontend.FunctionalProgramming },
        { name: Frontend.Handlebars },
      ]),
      new SkillCategoryModel(SkillType.Backend, [{ name: Backend.Nodejs }]),
      new SkillCategoryModel(SkillType.Testing, [
        { name: Testing.Qunit },
        { name: Testing.Msw },
        { name: Testing.Jest },
      ]),
      new SkillCategoryModel(SkillType.ToolingAndVcs, [
        { name: ToolingAndVcs.Prettier },
        { name: ToolingAndVcs.Eslint },
        { name: ToolingAndVcs.Github },
        { name: ToolingAndVcs.Npm },
      ]),
      new SkillCategoryModel(SkillType.DevopsAndSystems, [
        { name: DevopsAndSystems.Docker },
        { name: DevopsAndSystems.AwsLambdaS3Ec2 },
        { name: DevopsAndSystems.Linux },
        { name: DevopsAndSystems.Macos },
        { name: DevopsAndSystems.Jenkins },
      ]),
      new SkillCategoryModel(SkillType.ApisAndDataFormats, [
        { name: ApisAndDataFormats.Swagger },
        { name: ApisAndDataFormats.Postman },
      ]),
      new SkillCategoryModel(SkillType.ManagementAndStrategy, [
        { name: ManagementAndStrategy.Jira },
        { name: ManagementAndStrategy.Scrum },
        { name: ManagementAndStrategy.AnaliticaGtmDtm },
        { name: ManagementAndStrategy.TechnicalDocumentation },
      ]),
      new SkillCategoryModel(SkillType.Ia, [{ name: Ia.Webmcp }]),
    ],
  },
  {
    id: 'ntt-data',
    name: 'NTT Data',
    date: 'nttDataDate',
    city: 'sevilla',
    companyLink: 'https://www.nttdata.com/global/en/',
    position: 'nttDataPosition',
    description: 'nttDataDescription',
    skillCategories: [
      new SkillCategoryModel(SkillType.Frontend, [
        { name: Frontend.Typescript },
        { name: Frontend.Javascript },
        { name: Frontend.Nextjs },
        { name: Frontend.React },
        { name: Frontend.ReduxAndContextApi },
        { name: Frontend.Primereact },
        { name: Frontend.Rxjs },
        { name: Frontend.Html },
        { name: Frontend.Css },
        { name: Frontend.Sass },
      ]),
      new SkillCategoryModel(SkillType.Backend, [
        { name: Backend.Nodejs },
        { name: Backend.Nestjs },
        { name: Backend.Express },
      ]),
      new SkillCategoryModel(SkillType.DatabasesAndSearch, [
        { name: DatabasesAndSearch.Mongodb },
      ]),
      new SkillCategoryModel(SkillType.Testing, [{ name: Testing.Jest }]),
      new SkillCategoryModel(SkillType.ApisAndDataFormats, [
        { name: ApisAndDataFormats.Swagger },
      ]),
      new SkillCategoryModel(SkillType.ToolingAndVcs, [
        { name: ToolingAndVcs.Github },
        { name: ToolingAndVcs.Npm },
      ]),
      new SkillCategoryModel(SkillType.DevopsAndSystems, [
        { name: DevopsAndSystems.Docker },
        { name: DevopsAndSystems.AwsLambdaS3Ec2 },
        { name: DevopsAndSystems.Linux },
        { name: DevopsAndSystems.Windows },
        { name: DevopsAndSystems.Jenkins },
      ]),
      new SkillCategoryModel(SkillType.ManagementAndStrategy, [
        { name: ManagementAndStrategy.Jira },
        { name: ManagementAndStrategy.Scrum },
      ]),
    ],
  },
  {
    id: 'betix',
    name: 'BeTIX',
    date: 'betixDate',
    city: 'barcelona',
    companyLink: '',
    position: 'betixPosition',
    description: 'betixDescription',
    skillCategories: [
      new SkillCategoryModel(SkillType.Frontend, [
        { name: Frontend.Typescript },
        { name: Frontend.Javascript },
        { name: Frontend.React },
        { name: Frontend.ReduxAndContextApi },
        { name: Frontend.Angularjs },
        { name: Frontend.Bootstrap },
        { name: Frontend.D3 },
        { name: Frontend.Konva },
        { name: Frontend.Html },
        { name: Frontend.Css },
        { name: Frontend.Sass },
        { name: Frontend.Less },
      ]),
      new SkillCategoryModel(SkillType.Backend, [
        { name: Backend.Nodejs },
        { name: Backend.Python },
        { name: Backend.Java },
      ]),
      new SkillCategoryModel(SkillType.Testing, [
        { name: Testing.Jasmine },
        { name: Testing.Mocha },
      ]),
      new SkillCategoryModel(SkillType.ToolingAndVcs, [
        { name: ToolingAndVcs.Requirejs },
        { name: ToolingAndVcs.Grunt },
        { name: ToolingAndVcs.Gulp },
        { name: ToolingAndVcs.Webpack },
        { name: ToolingAndVcs.Mercurial },
        { name: ToolingAndVcs.Github },
        { name: ToolingAndVcs.Npm },
      ]),
      new SkillCategoryModel(SkillType.DevopsAndSystems, [
        { name: DevopsAndSystems.ShellScript },
        { name: DevopsAndSystems.AwsLambdaS3Ec2 },
        { name: DevopsAndSystems.Linux },
        { name: DevopsAndSystems.Windows },
        { name: DevopsAndSystems.Jenkins },
      ]),
      new SkillCategoryModel(SkillType.ManagementAndStrategy, [
        { name: ManagementAndStrategy.AnaliticaGtmDtm },
        { name: ManagementAndStrategy.Scrum },
      ]),
    ],
  },
  {
    id: 'crealogix',
    name: 'Crealogix',
    date: 'crealogixDate',
    city: 'barcelona',
    companyLink: 'https://axendia.crealogix.com/',
    position: 'crealogixPosition',
    description: 'crealogixDescription',
    skillCategories: [
      new SkillCategoryModel(SkillType.Frontend, [
        { name: Frontend.Javascript },
        { name: Frontend.Angular },
        { name: Frontend.Angularjs },
        { name: Frontend.Jquery },
        { name: Frontend.Typescript },
        { name: Frontend.Bootstrap },
        { name: Frontend.Foundation },
        { name: Frontend.Html },
        { name: Frontend.Css },
        { name: Frontend.Sass },
        { name: Frontend.Less },
        { name: Frontend.Twig },
        { name: Frontend.Blade },
      ]),
      new SkillCategoryModel(SkillType.Backend, [{ name: Backend.Php }]),
      new SkillCategoryModel(SkillType.DatabasesAndSearch, [
        { name: DatabasesAndSearch.Sql },
      ]),
      new SkillCategoryModel(SkillType.ToolingAndVcs, [
        { name: ToolingAndVcs.Grunt },
        { name: ToolingAndVcs.Gulp },
        { name: ToolingAndVcs.Github },
        { name: ToolingAndVcs.Npm },
        { name: ToolingAndVcs.Bower },
      ]),
      new SkillCategoryModel(SkillType.DevopsAndSystems, [
        { name: DevopsAndSystems.Linux },
      ]),
    ],
  },
  {
    id: 'ximdex',
    name: 'Ximdex',
    date: 'ximdexDate',
    city: 'sevilla',
    companyLink: 'https://www.ximdex.com/',
    position: 'ximdexPosition',
    description: 'ximdexDescription',
    skillCategories: [
      new SkillCategoryModel(SkillType.Frontend, [
        { name: Frontend.Javascript },
        { name: Frontend.Jquery },
        { name: Frontend.Riot },
        { name: Frontend.Angularjs },
        { name: Frontend.Coffeescript },
        { name: Frontend.Bootstrap },
        { name: Frontend.Html },
        { name: Frontend.Css },
        { name: Frontend.Less },
        { name: Frontend.Sass },
        { name: Frontend.Twig },
        { name: Frontend.Blade },
        { name: Frontend.Smarty },
      ]),
      new SkillCategoryModel(SkillType.Backend, [{ name: Backend.Php }]),
      new SkillCategoryModel(SkillType.DatabasesAndSearch, [
        { name: DatabasesAndSearch.Sql },
        { name: DatabasesAndSearch.ApacheSolr },
        { name: DatabasesAndSearch.Elasticsearch },
        { name: DatabasesAndSearch.Kibana },
      ]),
      new SkillCategoryModel(SkillType.ApisAndDataFormats, [
        { name: ApisAndDataFormats.Json },
      ]),
      new SkillCategoryModel(SkillType.ToolingAndVcs, [
        { name: ToolingAndVcs.Grunt },
        { name: ToolingAndVcs.Gulp },
        { name: ToolingAndVcs.Github },
        { name: ToolingAndVcs.Npm },
        { name: ToolingAndVcs.Composer },
        { name: ToolingAndVcs.Bower },
      ]),
      new SkillCategoryModel(SkillType.DevopsAndSystems, [
        { name: DevopsAndSystems.Linux },
        { name: DevopsAndSystems.Windows },
      ]),
      new SkillCategoryModel(SkillType.ManagementAndStrategy, [
        { name: ManagementAndStrategy.Scrum },
      ]),
      new SkillCategoryModel(SkillType.Design, [
        { name: Design.Illustrator },
        { name: Design.Photoshop },
        { name: Design.Fireworks },
        { name: Design.Gimp },
      ]),
    ],
  },
  {
    id: 'existo',
    name: 'Existo Diseño Web',
    date: 'existoDate',
    city: 'sevilla',
    companyLink: 'https://www.existo.es/',
    position: 'existoPosition',
    description: 'existoDescription',
    skillCategories: [
      new SkillCategoryModel(SkillType.Frontend, [
        { name: Frontend.Javascript },
        { name: Frontend.Jquery },
        { name: Frontend.Bootstrap },
        { name: Frontend.Html },
        { name: Frontend.Css },
        { name: Frontend.Less },
        { name: Frontend.Sass },
        { name: Frontend.Smarty },
      ]),
      new SkillCategoryModel(SkillType.Backend, [{ name: Backend.Php }]),
      new SkillCategoryModel(SkillType.DatabasesAndSearch, [
        { name: DatabasesAndSearch.Sql },
      ]),
      new SkillCategoryModel(SkillType.DevopsAndSystems, [
        { name: DevopsAndSystems.Windows },
      ]),
      new SkillCategoryModel(SkillType.ManagementAndStrategy, [
        { name: ManagementAndStrategy.Lean },
      ]),
      new SkillCategoryModel(SkillType.Design, [
        { name: Design.Illustrator },
        { name: Design.Photoshop },
        { name: Design.Fireworks },
      ]),
    ],
  },
  {
    id: 'freelance',
    name: 'Freelance',
    date: 'freelanceDate',
    city: 'sevilla',
    companyLink: '',
    position: 'freelancePosition',
    description: 'freelanceDescription',
    skillCategories: [
      new SkillCategoryModel(SkillType.Frontend, [
        { name: Frontend.Javascript },
        { name: Frontend.Jquery },
        { name: Frontend.Html },
        { name: Frontend.Css },
      ]),
      new SkillCategoryModel(SkillType.Backend, [{ name: Backend.Php }]),
      new SkillCategoryModel(SkillType.DatabasesAndSearch, [
        { name: DatabasesAndSearch.Sql },
      ]),
      new SkillCategoryModel(SkillType.DevopsAndSystems, [
        { name: DevopsAndSystems.Windows },
      ]),
    ],
  },
  {
    id: 'gaesa',
    name: 'Gaesa',
    date: 'gaesaDate',
    city: 'sevilla',
    companyLink: '',
    position: 'gaesaPosition',
    description: 'gaesaDescription',
    skillCategories: [
      new SkillCategoryModel(SkillType.Frontend, [
        { name: Frontend.Javascript },
        { name: Frontend.Html },
        { name: Frontend.Css },
      ]),
      new SkillCategoryModel(SkillType.Backend, [{ name: Backend.Php }]),
      new SkillCategoryModel(SkillType.DatabasesAndSearch, [
        { name: DatabasesAndSearch.Sql },
      ]),
      new SkillCategoryModel(SkillType.DevopsAndSystems, [
        { name: DevopsAndSystems.Windows },
      ]),
      new SkillCategoryModel(SkillType.Design, [
        { name: Design.Illustrator },
        { name: Design.Photoshop },
        { name: Design.Fireworks },
        { name: Design.AdobeFlashActionscript },
      ]),
    ],
  },
] satisfies Array<Experience>;
