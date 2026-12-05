import { about } from './about';
import { addon } from './addon';
import { pkg } from './package';
import { project } from './project';
import { service } from './service';
import { siteSettings } from './siteSettings';
import { textBlock } from './textBlock';

export const schemaTypes = [siteSettings, about, service, project, pkg, addon, textBlock];

// Documents that exist exactly once.
export const singletonTypes = new Set(['siteSettings', 'about']);
