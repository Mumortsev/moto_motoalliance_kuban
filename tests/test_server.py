import unittest
from unittest.mock import patch
import server
class Tests(unittest.TestCase):
    def test_phone(self):
        for v in ("abcde","123","1234567890123456",None):self.assertFalse(server.valid_phone(v))
        self.assertTrue(server.valid_phone("+7 (999) 123-45-67"))
    def test_lead(self):
        base=dict(kind="service",contact="+79991234567",model="Harley",division="custom",subclass="Круизер / Софтейл",service_ids=["custom-1"],consent=True)
        self.assertEqual(server.validate_lead(base)["service_ids"],["custom-1"])
        self.assertEqual(server.validate_lead(dict(base,estimated_total=1))["estimated_total"],45600)
        for update in ({"consent":False},{"service_ids":[]},{"service_ids":["cross-1"]},{"contact":"abcde"},{"subclass":"invalid"}):
            with self.assertRaises(ValueError):server.validate_lead(dict(base,**update))
    def test_import(self):
        with self.assertRaises(ValueError):server.validate_lead(dict(kind="import",contact="+79991234567",consent=True))
        self.assertEqual(server.validate_lead(dict(kind="import",contact="+79991234567",model="KTM",consent=True))["model"],"KTM")
    def test_ai(self):
        self.assertEqual(server.validate_ai(dict(query="test",division="cross",mode="defect")),("test","cross","defect"))
        for d in ([],{"query":7},{"query":"x"*501,"division":"custom","mode":"defect"}):
            with self.assertRaises(ValueError):server.validate_ai(d)
    def test_disabled_defaults(self):
        with patch.dict("os.environ",{},clear=True):
            self.assertFalse(server.ai_ready());self.assertFalse(server.leads_ready())
    def test_ai_off_overrides_key(self):
        with patch.dict("os.environ",{"AI_ENABLED":"true","AI_MODE":"off","DEEPINFRA_API_KEY":"test","CONTENT_APPROVED":"true","PUBLIC_ORIGIN":"https://example.invalid"},clear=True):
            self.assertFalse(server.ai_ready())
    def test_rate(self):
        for _ in range(4):self.assertTrue(server.rate_allowed("unit","test",4))
        self.assertFalse(server.rate_allowed("unit","test",4))
if __name__=="__main__":unittest.main()
