import { describe, expect, test } from "vitest";

import * as blurhashUrl from "../../lib/blurhash-url";

describe("public entry point exports", () => {
  test("exports extractBlurhashComponentDimensions and not its error class", () => {
    expect(typeof blurhashUrl.extractBlurhashComponentDimensions).toBe("function");
    expect("InvalidBlurhashComponentDimensions" in blurhashUrl).toBe(false);
  });
});
