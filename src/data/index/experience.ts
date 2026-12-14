import { Skill, SkillCategory } from '@/constants/skill';
import {
  SkillCategoryModel,
  type AnySkillCategory,
} from '@/models/skill-category';
import type { TKey } from '@/types/i18n';

export interface Experience {
  id: string;
  name: string;
  date: TKey;
  city: TKey;
  position: TKey;
  description: TKey;
  skillCategories: Array<AnySkillCategory>;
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
      new SkillCategoryModel(SkillCategory.Frontend, [
        { name: Skill.Typescript },
        { name: Skill.Javascript },
        { name: Skill.Ember },
        { name: Skill.ReduxAndContextApi },
        { name: Skill.D3 },
        { name: Skill.Html },
        { name: Skill.Css },
        { name: Skill.Sass },
        { name: Skill.Tailwind },
        { name: Skill.FunctionalProgramming },
        { name: Skill.Handlebars },
      ]),
      new SkillCategoryModel(SkillCategory.Backend, [{ name: Skill.Nodejs }]),
      new SkillCategoryModel(SkillCategory.Testing, [
        { name: Skill.Qunit },
        { name: Skill.Msw },
        { name: Skill.Jest },
      ]),
      new SkillCategoryModel(SkillCategory.ToolingAndVcs, [
        { name: Skill.Prettier },
        { name: Skill.Eslint },
        { name: Skill.Github },
        { name: Skill.Npm },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndSystems, [
        { name: Skill.Docker },
        { name: Skill.AwsLambdaS3Ec2 },
        { name: Skill.Linux },
        { name: Skill.Macos },
        { name: Skill.Jenkins },
      ]),
      new SkillCategoryModel(SkillCategory.ApisAndDataFormats, [
        { name: Skill.Swagger },
        { name: Skill.Postman },
      ]),
      new SkillCategoryModel(SkillCategory.ManagementAndStrategy, [
        { name: Skill.Jira },
        { name: Skill.Scrum },
        { name: Skill.AnalyticsGtmDtm },
        { name: Skill.TechnicalDocumentation },
      ]),
      new SkillCategoryModel(SkillCategory.Ia, [{ name: Skill.Webmcp }]),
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
      new SkillCategoryModel(SkillCategory.Frontend, [
        { name: Skill.Typescript },
        { name: Skill.Javascript },
        { name: Skill.Nextjs },
        { name: Skill.React },
        { name: Skill.ReduxAndContextApi },
        { name: Skill.Primereact },
        { name: Skill.Rxjs },
        { name: Skill.Html },
        { name: Skill.Css },
        { name: Skill.Sass },
      ]),
      new SkillCategoryModel(SkillCategory.Backend, [
        { name: Skill.Nodejs },
        { name: Skill.Nestjs },
        { name: Skill.Express },
      ]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Mongodb },
      ]),
      new SkillCategoryModel(SkillCategory.Testing, [{ name: Skill.Jest }]),
      new SkillCategoryModel(SkillCategory.ApisAndDataFormats, [
        { name: Skill.Swagger },
      ]),
      new SkillCategoryModel(SkillCategory.ToolingAndVcs, [
        { name: Skill.Github },
        { name: Skill.Npm },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndSystems, [
        { name: Skill.Docker },
        { name: Skill.AwsLambdaS3Ec2 },
        { name: Skill.Linux },
        { name: Skill.Windows },
        { name: Skill.Jenkins },
      ]),
      new SkillCategoryModel(SkillCategory.ManagementAndStrategy, [
        { name: Skill.Jira },
        { name: Skill.Scrum },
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
      new SkillCategoryModel(SkillCategory.Frontend, [
        { name: Skill.Typescript },
        { name: Skill.Javascript },
        { name: Skill.React },
        { name: Skill.ReduxAndContextApi },
        { name: Skill.Angularjs },
        { name: Skill.Bootstrap },
        { name: Skill.D3 },
        { name: Skill.Konva },
        { name: Skill.Html },
        { name: Skill.Css },
        { name: Skill.Sass },
        { name: Skill.Less },
      ]),
      new SkillCategoryModel(SkillCategory.Backend, [
        { name: Skill.Nodejs },
        { name: Skill.Python },
        { name: Skill.Java },
      ]),
      new SkillCategoryModel(SkillCategory.Testing, [
        { name: Skill.Jasmine },
        { name: Skill.Mocha },
      ]),
      new SkillCategoryModel(SkillCategory.ToolingAndVcs, [
        { name: Skill.Requirejs },
        { name: Skill.Grunt },
        { name: Skill.Gulp },
        { name: Skill.Webpack },
        { name: Skill.Mercurial },
        { name: Skill.Github },
        { name: Skill.Npm },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndSystems, [
        { name: Skill.ShellScript },
        { name: Skill.AwsLambdaS3Ec2 },
        { name: Skill.Linux },
        { name: Skill.Windows },
        { name: Skill.Jenkins },
      ]),
      new SkillCategoryModel(SkillCategory.ManagementAndStrategy, [
        { name: Skill.AnalyticsGtmDtm },
        { name: Skill.Scrum },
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
      new SkillCategoryModel(SkillCategory.Frontend, [
        { name: Skill.Javascript },
        { name: Skill.Angular },
        { name: Skill.Angularjs },
        { name: Skill.Jquery },
        { name: Skill.Typescript },
        { name: Skill.Bootstrap },
        { name: Skill.Foundation },
        { name: Skill.Html },
        { name: Skill.Css },
        { name: Skill.Sass },
        { name: Skill.Less },
        { name: Skill.Twig },
        { name: Skill.Blade },
      ]),
      new SkillCategoryModel(SkillCategory.Backend, [{ name: Skill.Php }]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
      ]),
      new SkillCategoryModel(SkillCategory.ToolingAndVcs, [
        { name: Skill.Grunt },
        { name: Skill.Gulp },
        { name: Skill.Github },
        { name: Skill.Npm },
        { name: Skill.Bower },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndSystems, [
        { name: Skill.Linux },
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
      new SkillCategoryModel(SkillCategory.Frontend, [
        { name: Skill.Javascript },
        { name: Skill.Jquery },
        { name: Skill.Riot },
        { name: Skill.Angularjs },
        { name: Skill.Coffeescript },
        { name: Skill.Bootstrap },
        { name: Skill.Html },
        { name: Skill.Css },
        { name: Skill.Less },
        { name: Skill.Sass },
        { name: Skill.Twig },
        { name: Skill.Blade },
        { name: Skill.Smarty },
      ]),
      new SkillCategoryModel(SkillCategory.Backend, [{ name: Skill.Php }]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
        { name: Skill.ApacheSolr },
        { name: Skill.Elasticsearch },
        { name: Skill.Kibana },
      ]),
      new SkillCategoryModel(SkillCategory.ApisAndDataFormats, [
        { name: Skill.Json },
      ]),
      new SkillCategoryModel(SkillCategory.ToolingAndVcs, [
        { name: Skill.Grunt },
        { name: Skill.Gulp },
        { name: Skill.Github },
        { name: Skill.Npm },
        { name: Skill.Composer },
        { name: Skill.Bower },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndSystems, [
        { name: Skill.Linux },
        { name: Skill.Windows },
      ]),
      new SkillCategoryModel(SkillCategory.ManagementAndStrategy, [
        { name: Skill.Scrum },
      ]),
      new SkillCategoryModel(SkillCategory.Design, [
        { name: Skill.Illustrator },
        { name: Skill.Photoshop },
        { name: Skill.Fireworks },
        { name: Skill.Gimp },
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
      new SkillCategoryModel(SkillCategory.Frontend, [
        { name: Skill.Javascript },
        { name: Skill.Jquery },
        { name: Skill.Bootstrap },
        { name: Skill.Html },
        { name: Skill.Css },
        { name: Skill.Less },
        { name: Skill.Sass },
        { name: Skill.Smarty },
      ]),
      new SkillCategoryModel(SkillCategory.Backend, [{ name: Skill.Php }]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndSystems, [
        { name: Skill.Windows },
      ]),
      new SkillCategoryModel(SkillCategory.ManagementAndStrategy, [
        { name: Skill.Lean },
      ]),
      new SkillCategoryModel(SkillCategory.Design, [
        { name: Skill.Illustrator },
        { name: Skill.Photoshop },
        { name: Skill.Fireworks },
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
      new SkillCategoryModel(SkillCategory.Frontend, [
        { name: Skill.Javascript },
        { name: Skill.Jquery },
        { name: Skill.Html },
        { name: Skill.Css },
      ]),
      new SkillCategoryModel(SkillCategory.Backend, [{ name: Skill.Php }]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndSystems, [
        { name: Skill.Windows },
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
      new SkillCategoryModel(SkillCategory.Frontend, [
        { name: Skill.Javascript },
        { name: Skill.Html },
        { name: Skill.Css },
      ]),
      new SkillCategoryModel(SkillCategory.Backend, [{ name: Skill.Php }]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndSystems, [
        { name: Skill.Windows },
      ]),
      new SkillCategoryModel(SkillCategory.Design, [
        { name: Skill.Illustrator },
        { name: Skill.Photoshop },
        { name: Skill.Fireworks },
        { name: Skill.AdobeFlashActionscript },
      ]),
    ],
  },
] satisfies Array<Experience>;
