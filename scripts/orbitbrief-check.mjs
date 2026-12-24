import { orbitbriefGuard } from "../src/orbitbrief.mjs";
import assert from "node:assert/strict";

assert.equal(orbitbriefGuard({ id: "a", value: 5, limit: 10 }).ok, true);
assert.equal(orbitbriefGuard({ id: "a", value: 11, limit: 10 }).ok, false);
console.log("OrbitBrief guard OK");
