import json
import urllib.request
import urllib.parse

def discover():
    resources = {}
    for term in ("ipoteci", "tranzactii imobiliare", "ANCPI"):
        for start in range(0, 1000, 100):
            url = "https://data.gov.ro/api/3/action/package_search?" + urllib.parse.urlencode({"q": term, "rows": 100, "start": start})
            with urllib.request.urlopen(url, timeout=30) as response:
                payload = json.load(response)
            if not payload.get("success"):
                raise RuntimeError("CKAN search failed")
            result = payload["result"]
            for package in result["results"]:
                org = package.get("organization") or {}
                identity = (org.get("title","") + " " + org.get("name","")).lower()
                if "ancpi" not in identity and "cadastru" not in identity:
                    continue
                for resource in package.get("resources", []):
                    resources[resource["id"]] = {k: resource.get(k) for k in ("id","name","url","format","description")}
                    resources[resource["id"]]["dataset"] = package["name"]
            if start + 100 >= result["count"]:
                break
        else:
            raise RuntimeError("Search pagination limit exceeded")
    return {"resources": list(resources.values()), "engineEligible": False, "reason": "Discovery only; definitions and monthly counts require verification"}

if __name__ == "__main__":
    print(json.dumps(discover(), ensure_ascii=False, indent=2))
