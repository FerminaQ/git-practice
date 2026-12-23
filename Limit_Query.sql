SELECT
    CONCAT(pers.first_name, ' ', pers.last_name) AS purchased_by,
    SUM(fd.unit_price * inv.food_quantity) AS total_spent_on_fridge_contents
FROM inventory AS inv
LEFT JOIN food AS fd
    ON inv.food_code = fd.food_code
LEFT JOIN person AS pers
    ON inv.purchased_by = pers.person_code
WHERE inv.inventory_status <> 'finished'
GROUP BY pers.person_code, pers.first_name, pers.last_name
ORDER BY Total_Spent_on_Fridge_Contents
LIMIT 1;