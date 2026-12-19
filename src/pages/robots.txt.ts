import {indexable} from '../config';
export const GET=()=>new Response(indexable?'User-agent: *\nAllow: /\n':'User-agent: *\nDisallow: /\n');
