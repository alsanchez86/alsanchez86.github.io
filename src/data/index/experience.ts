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
        { name: Skill.CssSass },
        { name: Skill.Tailwind },
        { name: Skill.FunctionalProgramming },
        { name: Skill.Webmcp },
        { name: Skill.AnalyticsGtmDtm },
      ]),
      new SkillCategoryModel(SkillCategory.BackendAndApis, [
        { name: Skill.Nodejs },
        { name: Skill.RestApiAndSwagger },
      ]),
      new SkillCategoryModel(SkillCategory.Testing, [
        { name: Skill.Qunit },
        { name: Skill.Msw },
        { name: Skill.Jest },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndTooling, [
        { name: Skill.Docker },
        { name: Skill.AwsLambdaS3Ec2 },
        { name: Skill.LinuxAndShellScript },
        { name: Skill.Jenkins },
        { name: Skill.Github },
        { name: Skill.EslintAndPrettier },
      ]),
      new SkillCategoryModel(SkillCategory.ArchitectureAndAgile, [
        { name: Skill.AgileAndJira },
        { name: Skill.TechnicalDocumentation },
      ]),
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
        { name: Skill.ReactAndNextjs },
        { name: Skill.ReduxAndContextApi },
        { name: Skill.Rxjs },
        { name: Skill.Html },
        { name: Skill.CssSass },
      ]),
      new SkillCategoryModel(SkillCategory.BackendAndApis, [
        { name: Skill.Nodejs },
        { name: Skill.Nestjs },
        { name: Skill.Express },
        { name: Skill.RestApiAndSwagger },
      ]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Mongodb },
      ]),
      new SkillCategoryModel(SkillCategory.Testing, [{ name: Skill.Jest }]),
      new SkillCategoryModel(SkillCategory.DevopsAndTooling, [
        { name: Skill.Docker },
        { name: Skill.AwsLambdaS3Ec2 },
        { name: Skill.LinuxAndShellScript },
        { name: Skill.Jenkins },
        { name: Skill.Github },
      ]),
      new SkillCategoryModel(SkillCategory.ArchitectureAndAgile, [
        { name: Skill.AgileAndJira },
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
        { name: Skill.ReactAndNextjs },
        { name: Skill.ReduxAndContextApi },
        { name: Skill.AngularAndAngularjs },
        { name: Skill.Bootstrap },
        { name: Skill.D3 },
        { name: Skill.Html },
        { name: Skill.CssSass },
        { name: Skill.AnalyticsGtmDtm },
      ]),
      new SkillCategoryModel(SkillCategory.BackendAndApis, [
        { name: Skill.Nodejs },
        { name: Skill.Python },
        { name: Skill.Java },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndTooling, [
        { name: Skill.AwsLambdaS3Ec2 },
        { name: Skill.LinuxAndShellScript },
        { name: Skill.Jenkins },
        { name: Skill.Github },
        { name: Skill.Webpack },
      ]),
      new SkillCategoryModel(SkillCategory.ArchitectureAndAgile, [
        { name: Skill.AgileAndJira },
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
        { name: Skill.Typescript },
        { name: Skill.AngularAndAngularjs },
        { name: Skill.Bootstrap },
        { name: Skill.Html },
        { name: Skill.CssSass },
      ]),
      new SkillCategoryModel(SkillCategory.BackendAndApis, [
        { name: Skill.Php },
      ]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndTooling, [
        { name: Skill.LinuxAndShellScript },
        { name: Skill.Github },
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
        { name: Skill.AngularAndAngularjs },
        { name: Skill.Bootstrap },
        { name: Skill.Html },
        { name: Skill.CssSass },
      ]),
      new SkillCategoryModel(SkillCategory.BackendAndApis, [
        { name: Skill.Php },
      ]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
        { name: Skill.ApacheSolr },
        { name: Skill.ElasticStack },
      ]),
      new SkillCategoryModel(SkillCategory.DevopsAndTooling, [
        { name: Skill.LinuxAndShellScript },
        { name: Skill.Github },
      ]),
      new SkillCategoryModel(SkillCategory.ArchitectureAndAgile, [
        { name: Skill.AgileAndJira },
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
        { name: Skill.Bootstrap },
        { name: Skill.Html },
        { name: Skill.CssSass },
      ]),
      new SkillCategoryModel(SkillCategory.BackendAndApis, [
        { name: Skill.Php },
      ]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
      ]),
      new SkillCategoryModel(SkillCategory.ArchitectureAndAgile, [
        { name: Skill.AgileAndJira },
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
        { name: Skill.Html },
        { name: Skill.CssSass },
      ]),
      new SkillCategoryModel(SkillCategory.BackendAndApis, [
        { name: Skill.Php },
      ]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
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
        { name: Skill.CssSass },
      ]),
      new SkillCategoryModel(SkillCategory.BackendAndApis, [
        { name: Skill.Php },
      ]),
      new SkillCategoryModel(SkillCategory.DatabasesAndSearch, [
        { name: Skill.Sql },
      ]),
    ],
  },
] satisfies Array<Experience>;
