/** One decorator per DTO field: validation and Swagger documentation together. */
import { applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsBoolean, IsIn, IsInt, IsISO8601, IsNumber, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength, ValidateNested } from 'class-validator';

type Opt = { optional?: boolean; example?: unknown; description?: string };
const field = (o: Opt, api: object, ...rules: PropertyDecorator[]) =>
  applyDecorators(ApiProperty({ required: !o.optional, example: o.example, description: o.description, ...api } as any), ...(o.optional ? [IsOptional()] : []), ...rules);

export const Str = (o: Opt & { min?: number; max?: number; pattern?: RegExp } = {}) =>
  field(o, { type: String, maxLength: o.max ?? 200, ...((o.min ?? 1) > 1 ? { minLength: o.min } : {}), ...(o.pattern ? { pattern: o.pattern.source } : {}) }, IsString(), MinLength(o.min ?? 1), MaxLength(o.max ?? 200), ...(o.pattern ? [Matches(o.pattern)] : []));
export const Int = (o: Opt & { min?: number; max?: number } = {}) =>
  field(o, { type: 'integer', minimum: o.min ?? 0, maximum: o.max ?? 1_000_000_000 }, Type(() => Number), IsInt(), Min(o.min ?? 0), Max(o.max ?? 1_000_000_000));
export const Num = (o: Opt & { min: number; max: number }) =>
  field(o, { type: Number, minimum: o.min, maximum: o.max }, Type(() => Number), IsNumber(), Min(o.min), Max(o.max));
export const Bool = (o: Opt = {}) => field(o, { type: Boolean }, IsBoolean());
export const When = (o: Opt = {}) => field(o, { type: String, format: 'date-time' }, IsISO8601({ strict: true }));
export const OneOf = (values: readonly string[], o: Opt = {}) => field(o, { enum: values }, IsIn(values));
export const Strs = (o: Opt & { many?: number } = {}) => field(o, { type: [String] }, IsArray(), ArrayMaxSize(o.many ?? 30), IsString({ each: true }), MaxLength(500, { each: true }));

export class PageQuery {
  @Int({ optional: true, min: 1, max: 100, example: 20, description: 'How many; default 20' }) limit = 20;
  @Int({ optional: true, max: 100_000, example: 0, description: 'How many to leave out from the start; default 0' }) offset = 0;
  @Str({ optional: true, max: 40, pattern: /^-?[A-Za-z]+$/, description: 'Column to sort by, over all pages; with - in front the other way round. A wrong name is answered with the possible ones' }) sort?: string;
}
/** An object, or a list of them, each checked by its own rules. */
export const Nested = (of: () => any, many = false) => (target: object, key: string) => {
  ApiProperty({ type: many ? [of()] : of(), required: false })(target, key); IsOptional()(target, key); Type(of)(target, key); ValidateNested({ each: many })(target, key);
  if (many) { IsArray()(target, key); ArrayMaxSize(50)(target, key); }
};
