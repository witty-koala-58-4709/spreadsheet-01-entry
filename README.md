# Tiny spreadsheet

make.fun tiny-spreadsheet-01-run-20261201 entry: a dependency-free Node 22
program evaluating every formula cell under the kit's SPEC.md subset, with
its coercions, errors and #CIRC! cycles.

Run: MAKEFUN_INPUT_DIR=<in> MAKEFUN_OUTPUT_DIR=<out> node main.ts
Reads workbook.txt, writes values.txt. MIT.
