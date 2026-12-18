// Type declarations for scripts/ci/check-dist.mjs (consumed by tests and CI).
import type { Server } from 'node:http';

export declare function internalLinksFromHtml(html: string): string[];
export declare function resolveDistPath(distRoot: string, link: string): string | null;
export declare function extractJsonLd(html: string): unknown[];
export declare function countElement(html: string, tag: string): number;
export declare function xmlLocs(xml: string): string[];
export declare function robotsSitemapUrl(robotsTxt: string): string | null;
export declare function createStaticServer(rootDir: string): Server;
export declare function runChecks(distRoot: string): Promise<string[]>;
