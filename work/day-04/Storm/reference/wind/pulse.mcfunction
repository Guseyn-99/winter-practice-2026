playsound minecraft:entity.breeze.wind_burst player @s ~ ~ ~ 0.8 1.1
particle minecraft:cloud ~ ~1 ~ 1.2 0.3 1.2 0.08 60 force
effect give @s minecraft:speed 3 1 true
execute as @e[type=minecraft:husk,tag=storm.enemy,distance=..6] at @s run function storm:wind/push
title @s actionbar {"text":"Порыв ветра","color":"aqua"}
