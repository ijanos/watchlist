import { explorerHash, explorerResponse } from '../../data/explorer';

export function getStaticPaths() {
 return [{ params: { hash: explorerHash } }];
}

export const GET = explorerResponse;
