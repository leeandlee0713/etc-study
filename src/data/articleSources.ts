import {articlesKo} from './articlesKo';
import {articlesEn} from './articlesEn';
import type {Article} from '../types';
export const articleSources:Article[]=[...articlesKo,...articlesEn];
