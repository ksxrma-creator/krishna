/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Template {
  id: string;
  name: string;
  url: string;
  category: string;
  emoji: string;
}

export interface ClientQuote {
  text: string;
  severity: "low" | "medium" | "high" | "critical";
  emotion: string;
}

export interface InspectorData {
  tagName: string;
  width: number;
  height: number;
  color: string;
  fontFamily: string;
}
