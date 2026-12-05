"""Rút gọn G/R cho các Unit B2 trở lên."""
from eslib import write_unit
from lib import G, R


def unit(n, tvi, ten, data, grammar, readings, level='B2'):
    low = level.lower()
    write_unit(level, n, tvi, ten, data,
               [G(f'es.{low}.g.' + g[0], *g[1:], zh=False) for g in grammar],
               [R(f'es.{low}.r.' + r[0], *r[1:], zh=False) for r in readings])
