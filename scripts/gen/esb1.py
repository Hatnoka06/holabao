"""Rút gọn G/R cho các Unit B1."""
from eslib import write_unit
from lib import G, R


def unit(n, tvi, ten, data, grammar, readings):
    write_unit('B1', n, tvi, ten, data,
               [G('es.b1.g.' + g[0], *g[1:], zh=False) for g in grammar],
               [R('es.b1.r.' + r[0], *r[1:], zh=False) for r in readings])
