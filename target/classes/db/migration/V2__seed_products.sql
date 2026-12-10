-- V2__seed_products.sql
-- Produtos de exemplo (semente) para o catálogo.
-- Preços em centavos.

INSERT INTO products (name, description, price_cents, available) VALUES
    ('Hambúrguer Artesanal', 'Pão brioche, carne 180g, alface, tomate e molho especial', 3290, true),
    ('Pizza Margherita', 'Molho de tomate, muçarela de búfala e manjericão fresco', 4290, true),
    ('Sushi Combo (12 peças)', 'Seleção de sashimi e maki com shoyu e gengibre', 5890, true),
    ('Salada Caesar', 'Alface romana, croutons, parmesão e molho caesar', 2490, true),
    ('Refrigerante Lata 350ml', 'Coca-Cola, Guaraná ou Sprite', 490, true);
