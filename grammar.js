/**
 * @file E100Asm grammar for tree-sitter
 * @author James Weng <wengj@umich.edu>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "e100_asm",

  rules: {
    source_file: $ => repeat(seq(
        choice(
          $.instruction,
          seq(optional($._whitespace), $.comment)),
        '\n',
      )),

    // Instructions are in the following format:
    // [label] opcode [arg1] [arg2] [arg3]
    // A label is optional and if it is not present, whitespace must be present
    // instead.
    instruction: $ => seq(
      choice($.label, $._whitespace),
      $.opcode,
      repeat($.arg),
      optional($.comment),
    ),

    comment: _ => token(seq('//', /[^\n]*/)),
    _whitespace: $ => /\s+/,
    label: $ => /(\w|\.)+/,
    opcode: $ => /\w+/,
    arg: $ => /\w+/,
    number: $ => /\d+/,
  }
});
