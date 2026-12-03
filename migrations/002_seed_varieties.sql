-- Migration 002 : données initiales — 21 références historiques
-- Source : collection.json / vignettes originales BAMA SEED

INSERT INTO varieties (product_id, name, slug, type, status, file, scene) VALUES
(83, 'O. Amnesia XXL Auto', 'o-amnesia-xxl-auto', 'Auto', 'available', 'O.-Amnesia-XXL-Auto.jpg', 'a cheerful giant cosmic explorer carrying a glowing citrus planet'),
(82, 'Nador Diesel Auto', 'nador-diesel-auto', 'Auto', 'available', 'Nador-Diesel-Auto.jpg', 'a retro Moroccan seaside rally car and smiling mechanic'),
(81, 'Mother Lode Auto', 'mother-lode-auto', 'Auto', 'available', 'Mother-Lode-Auto.jpg', 'a friendly gold prospector discovering a treasure chest'),
(79, 'Red Shaman Auto', 'red-shaman-auto', 'Auto', 'available', 'Red-Shaman-Auto.jpg', 'a whimsical red forest spirit with feather-like foliage'),
(78, 'Purple Kush Fem', 'purple-kush-fem', 'Fem', 'available', 'Purple-Kush-Fem.jpg', 'a purple mountain crowned by a serene regal lion'),
(77, 'Purple Haze Fem', 'purple-haze-fem', 'Fem', 'available', 'Purple-Haze-Fem.jpg', 'a playful purple cloud spirit and swirling musical notes'),
(76, 'Qandisha Auto Fem', 'qandisha-auto-fem', 'Auto', 'available', 'Qandisha-Auto-Fem.jpg', 'an elegant Moroccan folklore guardian in teal and gold'),
(75, 'Qandisha Fem', 'qandisha-fem', 'Fem', 'available', 'Qandisha-Fem.jpg', 'an elegant Moroccan folklore guardian in emerald and gold'),
(74, 'Go Fast Fem', 'go-fast-fem', 'Fem', 'available', 'Go-Fast-Fem.jpg', 'a smiling vintage racing driver with a green racing car'),
(72, 'Kif Plus Fem', 'kif-plus-fem', 'Fem', 'available', 'Kif-Plus-Fem.jpg', 'a friendly emerald superhero with a gold plus emblem'),
(71, 'Kif Plus Auto Fem', 'kif-plus-auto-fem', 'Auto', 'available', 'Kif-Plus-Auto-Fem.jpg', 'a friendly turquoise superhero with a gold plus emblem'),
(70, 'Big Nugget Auto Fem', 'big-nugget-auto-fem', 'Auto', 'available', 'Big-Nugget-Auto-Fem.jpg', 'a cheerful round golden nugget mascot with turquoise sneakers'),
(69, 'Big Nugget Fem', 'big-nugget-fem', 'Fem', 'available', 'Big-Nugget-Fem.jpg', 'a cheerful round golden nugget mascot with emerald sneakers'),
(68, 'O. Amnesia Flash Fem', 'o-amnesia-flash-fem', 'Fem', 'available', 'O.-Amnesia-Flash-Fem.jpg', 'a citrus-colored cosmic lightning explorer'),
(67, 'Kif Mandarine Auto Fem', 'kif-mandarine-auto-fem', 'Auto', 'available', 'Kif-Mandarine-Auto-Fem.jpg', 'a smiling tangerine explorer with Moroccan mosaic accents'),
(66, 'Kif Mandarine Auto Reg', 'kif-mandarine-auto-reg', 'Reg', 'out_of_stock', 'Kif-Mandarine-Auto-Reg.jpg', 'a smiling tangerine explorer in ochre with Moroccan mosaic accents'),
(37, 'Go Fast Auto Fem', 'go-fast-auto-fem', 'Auto', 'available', 'Go-Fast-Auto-Fem.jpg', 'a smiling vintage racing driver with a turquoise racing car'),
(35, 'Go Fast Auto Reg', 'go-fast-auto-reg', 'Reg', 'out_of_stock', 'Go-Fast-Auto-Reg.jpg', 'a smiling vintage racing driver with an ochre racing car'),
(33, 'Ben Obiwan Reg', 'ben-obiwan-reg', 'Reg', 'out_of_stock', 'Ben-Obiwan-Reg.jpg', 'an original friendly desert sage lion in a sand-colored cloak, no existing franchise character'),
(31, 'Rif Kafrine Reg', 'rif-kafrine-reg', 'Reg', 'out_of_stock', 'Rif-Kafrine-Reg.jpg', 'a cheerful Rif mountain adventurer with flowers'),
(28, 'Kif Ketama Regulars', 'kif-ketama-regulars', 'Regulars', 'available', 'Kif-Ketama-Regulars.jpg', 'a regal friendly lion overlooking the Rif mountains and Moroccan zellige')
ON CONFLICT (product_id) DO NOTHING;
