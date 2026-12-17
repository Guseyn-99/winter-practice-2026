# Перемещаем только отмеченную цель. Сначала проверяем пространство за спиной.
execute facing entity @p feet rotated ~ 0 if block ^ ^ ^-1 minecraft:air if block ^ ^1 ^-1 minecraft:air if block ^ ^2 ^-1 minecraft:air unless block ^ ^-1 ^-1 minecraft:air run tp @s ^ ^ ^-1
effect give @s minecraft:slowness 2 1 true
particle minecraft:end_rod ~ ~1 ~ 0.4 0.6 0.4 0.03 15 force
