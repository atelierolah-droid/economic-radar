"""Regression tests against extracted ANCPI cells, run from repository root."""
import json
import unittest
from pathlib import Path
from reconcile_ancpi_mortgages import reconcile, norm, COUNTIES

class Audit(unittest.TestCase):
    def setUp(self):
        self.items=json.loads(Path('mortgage-cells.json').read_text())
        self.base=json.loads(Path('research/ancpi/mortgage-baseline.json').read_text())

    def test_baseline(self):
        result=reconcile(self.items)
        for key,value in result.items():
            self.assertEqual(value,self.base[key],key)
        self.assertEqual(len(COUNTIES),42)
        self.assertEqual(len(COUNTIES)*sum(x['firstEdition'] is not None for x in result['monthly']),3906)
        self.assertEqual(result['annual2017'],254405)
        self.assertFalse(result['engineEligible'])
        self.assertEqual([x['period'] for x in result['monthly'] if x['outsideTitle']],
                         ['2016-10','2016-11','2016-12'])
        for year,total in self.base['annualFromMonthly'].items():
            months=[x for x in result['monthly'] if x['period'].startswith(year+'-')]
            self.assertEqual(len(months),12)
            self.assertEqual(sum(x['value'] for x in months),total)
            self.assertTrue(all(x['engineEligible'] is False for x in months))

    def test_balanced_revisions(self):
        rows=[r for r in self.items[0]['rows'][3:] if norm(r[0]) in COUNTIES and r[1]>0]
        rows[0][1]+=1
        rows[1][1]-=1
        result=reconcile(self.items)
        self.assertEqual(len(result['countyDifferences']),2)
        self.assertEqual(result['monthly'][0]['firstEdition'],result['monthly'][0]['value'])
        self.assertFalse(result['engineEligible'])

    def test_missing_value(self):
        next(r for r in self.items[1]['rows'][3:] if norm(r[0]) in COUNTIES)[1]=None
        with self.assertRaises(ValueError):
            reconcile(self.items)

    def test_wrong_month(self):
        self.items[0]['rows'][2][1]='2010-01'
        with self.assertRaises((AssertionError,ValueError)):
            reconcile(self.items)

    def test_missing_county(self):
        next(r for r in self.items[2]['rows'] if len(r)>=6 and norm(r[4]) in COUNTIES)[4]=''
        with self.assertRaises((AssertionError,ValueError)):
            reconcile(self.items)

if __name__=='__main__':
    unittest.main(verbosity=2)
