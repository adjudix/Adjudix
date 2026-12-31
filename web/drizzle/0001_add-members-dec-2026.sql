-- Adds the seven members the client listed on 24 and 31 Dec 2026 to the published
-- Members list (and to a saved draft, if there is one), skipping anyone already on it.
-- Without a published list the site shows src/lib/members.ts, which has them.
-- Undo: Collections > Members > History, in the console.
UPDATE `documents` SET `published` = json_insert(`published`, '$[#]', json('{"name": "Mr. Surya Narayan Singh", "credentials": "Senior Advocate designated by the Hon''ble High Court of Himachal Pradesh", "tier": "honorary", "profession": "lawyers", "code": "H-007/26"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`published`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`published`) WHERE json_extract(value, '$.name') = 'Mr. Surya Narayan Singh');
--> statement-breakpoint
UPDATE `documents` SET `draft` = json_insert(`draft`, '$[#]', json('{"name": "Mr. Surya Narayan Singh", "credentials": "Senior Advocate designated by the Hon''ble High Court of Himachal Pradesh", "tier": "honorary", "profession": "lawyers", "code": "H-007/26"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`draft`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`draft`) WHERE json_extract(value, '$.name') = 'Mr. Surya Narayan Singh');
--> statement-breakpoint
UPDATE `documents` SET `published` = json_insert(`published`, '$[#]', json('{"name": "Mr. Ajay Bagadia", "credentials": "Senior Advocate designated by the Hon''ble High Court of Madhya Pradesh", "tier": "honorary", "profession": "lawyers", "code": "H-008/26"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`published`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`published`) WHERE json_extract(value, '$.name') = 'Mr. Ajay Bagadia');
--> statement-breakpoint
UPDATE `documents` SET `draft` = json_insert(`draft`, '$[#]', json('{"name": "Mr. Ajay Bagadia", "credentials": "Senior Advocate designated by the Hon''ble High Court of Madhya Pradesh", "tier": "honorary", "profession": "lawyers", "code": "H-008/26"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`draft`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`draft`) WHERE json_extract(value, '$.name') = 'Mr. Ajay Bagadia');
--> statement-breakpoint
UPDATE `documents` SET `published` = json_insert(`published`, '$[#]', json('{"name": "Mr. Ravindra Singh Chhabra", "credentials": "Senior Advocate designated by the Hon''ble High Court of Madhya Pradesh", "tier": "honorary", "profession": "lawyers", "code": "H-009/26"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`published`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`published`) WHERE json_extract(value, '$.name') = 'Mr. Ravindra Singh Chhabra');
--> statement-breakpoint
UPDATE `documents` SET `draft` = json_insert(`draft`, '$[#]', json('{"name": "Mr. Ravindra Singh Chhabra", "credentials": "Senior Advocate designated by the Hon''ble High Court of Madhya Pradesh", "tier": "honorary", "profession": "lawyers", "code": "H-009/26"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`draft`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`draft`) WHERE json_extract(value, '$.name') = 'Mr. Ravindra Singh Chhabra');
--> statement-breakpoint
UPDATE `documents` SET `published` = json_insert(`published`, '$[#]', json('{"name": "Mr. Anuj Sharma", "credentials": "Corporate Official", "tier": "fellow", "profession": "corporate", "panel": true}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`published`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`published`) WHERE json_extract(value, '$.name') = 'Mr. Anuj Sharma');
--> statement-breakpoint
UPDATE `documents` SET `draft` = json_insert(`draft`, '$[#]', json('{"name": "Mr. Anuj Sharma", "credentials": "Corporate Official", "tier": "fellow", "profession": "corporate", "panel": true}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`draft`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`draft`) WHERE json_extract(value, '$.name') = 'Mr. Anuj Sharma');
--> statement-breakpoint
UPDATE `documents` SET `published` = json_insert(`published`, '$[#]', json('{"name": "Mrs. Diksha Bhatt", "credentials": "Corporate Official", "tier": "fellow", "profession": "corporate", "panel": true}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`published`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`published`) WHERE json_extract(value, '$.name') = 'Mrs. Diksha Bhatt');
--> statement-breakpoint
UPDATE `documents` SET `draft` = json_insert(`draft`, '$[#]', json('{"name": "Mrs. Diksha Bhatt", "credentials": "Corporate Official", "tier": "fellow", "profession": "corporate", "panel": true}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`draft`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`draft`) WHERE json_extract(value, '$.name') = 'Mrs. Diksha Bhatt');
--> statement-breakpoint
UPDATE `documents` SET `published` = json_insert(`published`, '$[#]', json('{"name": "Mr. Arjun Harkauli", "credentials": "Advocate-on-Record, Supreme Court of India", "tier": "fellow", "profession": "lawyers"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`published`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`published`) WHERE json_extract(value, '$.name') = 'Mr. Arjun Harkauli');
--> statement-breakpoint
UPDATE `documents` SET `draft` = json_insert(`draft`, '$[#]', json('{"name": "Mr. Arjun Harkauli", "credentials": "Advocate-on-Record, Supreme Court of India", "tier": "fellow", "profession": "lawyers"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`draft`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`draft`) WHERE json_extract(value, '$.name') = 'Mr. Arjun Harkauli');
--> statement-breakpoint
UPDATE `documents` SET `published` = json_insert(`published`, '$[#]', json('{"name": "Mr. Yugal Kishor Prasad", "credentials": "Supreme Court Advocate", "tier": "fellow", "profession": "lawyers"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`published`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`published`) WHERE json_extract(value, '$.name') = 'Mr. Yugal Kishor Prasad');
--> statement-breakpoint
UPDATE `documents` SET `draft` = json_insert(`draft`, '$[#]', json('{"name": "Mr. Yugal Kishor Prasad", "credentials": "Supreme Court Advocate", "tier": "fellow", "profession": "lawyers"}'))
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`draft`) = 'array'
  AND NOT EXISTS (SELECT 1 FROM json_each(`documents`.`draft`) WHERE json_extract(value, '$.name') = 'Mr. Yugal Kishor Prasad');
--> statement-breakpoint
UPDATE `documents` SET `published_at` = unixepoch() * 1000, `published_by` = 'Website update, 31 Dec 2026'
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`published`) = 'array';
--> statement-breakpoint
INSERT INTO `versions` (`type`, `key`, `data`, `published_at`, `published_by`)
SELECT `type`, `key`, `published`, `published_at`, `published_by` FROM `documents`
WHERE `type` = 'collection' AND `key` = 'members' AND json_type(`published`) = 'array';
