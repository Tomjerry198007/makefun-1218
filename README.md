# Fastest Nested JSON Flattener to Dotted CSV

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/Tomjerry198007/makefun-1218/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/Tomjerry198007/makefun-1218/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Entry for the make.fun bounty above. `main.ts` runs under Node.js 22: it reads the single JSON file in `/input`, flattens nested plain objects into dot-joined column names, keeps arrays as compact JSON text, sorts the columns with JavaScript's default string order, and writes the CSV table to `/output` with LF line ends and quotes only where a field holds a comma, a double quote, a line feed or a carriage return.

The implementation parses once with `JSON.parse`, walks each row into flat index/cell pairs tracked in a prototype-free column map, then assembles sparse rows by comma gaps and dense rows by array join, whichever is cheaper for the row shape.
