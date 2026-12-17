# Обычный осколок эха не подойдёт.
execute unless items entity @s weapon.mainhand minecraft:echo_shard[minecraft:custom_data~{storm:"core"}] run return run tellraw @s {"text":"Возьмите ядро грозы в основную руку.","color":"gold"}
clear @s minecraft:echo_shard[minecraft:custom_data~{storm:"core"}] 1
function storm:give/artifact
playsound minecraft:block.beacon.activate player @s ~ ~ ~ 0.6 1.5
