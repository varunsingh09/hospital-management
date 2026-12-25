/** State, then city, then PIN code, for addresses. */
import { Controller, Get, Header, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Str } from '../common/fields.js';
import { Public } from '../common/http.js';
import { Places } from '../models/index.js';
class OfState { @Str({ max: 80, example: 'Karnataka' }) state: string; }
class OfCity extends OfState { @Str({ max: 80, example: 'Mysuru' }) city: string; }
const ANY_CASE = { locale: 'en', strength: 2 };
@ApiTags('Places') @Controller('places')
export class PlacesController {
  @Public() @Get('states') @Header('Cache-Control', 'public, max-age=3600') @ApiOperation({ summary: 'States and union territories of India' }) async states(): Promise<string[]> { return (await Places.distinct('state') as string[]).sort((a, b) => a.localeCompare(b)); }
  @Public() @Get('cities') @Header('Cache-Control', 'public, max-age=3600') @ApiOperation({ summary: 'Cities and towns of a state' }) async cities(@Query() q: OfState) { return (await Places.find({ state: q.state }, 'city also').collation(ANY_CASE).lean()).map((p: any) => ({ city: p.city, also: p.also ?? [] })).sort((a, b) => a.city.localeCompare(b.city)); }
  @Public() @Get('pincodes') @Header('Cache-Control', 'public, max-age=3600') @ApiOperation({ summary: 'PIN codes of a city, with the names of post offices' }) async pincodes(@Query() q: OfCity) { const p: any = await Places.findOne({ state: q.state, city: q.city }, 'pincodes').collation(ANY_CASE).lean(); return (p?.pincodes ?? []).map((x: any) => ({ code: x.code, area: x.area })); }
}
