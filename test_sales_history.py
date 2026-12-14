import json
import unittest
from pathlib import Path
from sales_history import preserve_sales


class TestArchive(unittest.TestCase):
    def test_restore_and_repeat(self):
        feed = json.loads(Path('data.json').read_text())['property_sales']
        rows = feed['data']['series']['NATIONAL']
        saved = feed.pop('recovery_v31')
        rows[:] = [r for r in rows if r[0] not in {x['month'] for x in saved}]
        preserve_sales(preserve_sales(feed))
        self.assertEqual(feed['recovery_v31'], saved)
        for x in saved:
            self.assertEqual([r[1] for r in rows if r[0] == x['month']], [x['value']])

    def test_conflict(self):
        feed = preserve_sales({'data':{'series':{'NATIONAL':[['2025-11',100]]}}})
        self.assertIn('2025-11', feed['error'])
        self.assertIn(['2025-11',100], feed['data']['series']['NATIONAL'])
