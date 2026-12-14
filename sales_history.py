import json
from pathlib import Path


def preserve_sales(feed):
    archive = json.loads(Path(__file__).with_name('ancpi_recovery.json').read_text())
    rows = feed['data']['series']['NATIONAL']
    existing = {r[0]: r[1] for r in rows}
    if len(existing) != len(rows):
        raise ValueError('Duplicate national sales months')
    errors = [feed['error']] if feed.get('error') else []
    for entry in archive:
        month, value = entry['month'], entry['value']
        if month not in existing:
            rows.append([month, value])
        elif existing[month] != value:
            errors.append('Conflict arhivă vânzări ' + month)
    rows.sort(key=lambda r: r[0])
    feed['recovery_v31'] = archive
    feed['error'] = ' / '.join(dict.fromkeys(errors)) or None
    return feed
