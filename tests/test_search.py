"""Only explicit searches may use GitHub's public search page as a fallback."""
import json
import unittest
from unittest.mock import patch

import requests

from source import manual_search, parse_search_page


def page(number=1):
    items = [
        dict(public=True,repo={'repository':dict(owner_login='team',name='front')},
             hl_trunc_description='A <em>design</em> tool &amp; editor',followers=50),
        dict(public=False,repo={'repository':dict(owner_login='team',name='hidden')}),
        dict(public=True,repo={'repository':dict(owner_login='../demo',name='invalid')})]
    route=dict(type='repositories',page=number,results=items,page_count=2)
    data=json.dumps({'payload':{'blackbirdSearchRoute':route}})
    return ('<script data-target="react-app.embeddedData">'+data+'</script>').encode()


class SearchTests(unittest.TestCase):
    def test_online_backup_and_paging(self):
        with patch('source.get',side_effect=[requests.Timeout(),page(),page(2)]) as fetch:
            first=manual_search('前端',1,{})
            self.assertEqual(first['provider'],'web')
            self.assertTrue(first['more'])
            self.assertEqual([x['id'] for x in first['items']],['team/front'])
            self.assertEqual(first['items'][0]['raw'],'A design tool & editor')
            following=manual_search('前端',2,{},first['provider'])
            self.assertFalse(following['more'])
            self.assertEqual([a.args[0] for a in fetch.call_args_list],
                ['https://api.github.com/search/repositories','https://github.com/search','https://github.com/search'])
            self.assertEqual(fetch.call_args_list[-1].args[1]['p'],2)

    def test_do_not_retry_limit_or_bad_query(self):
        for status in (403,422,429):
            response=requests.Response()
            response.status_code=status
            with patch('source.get',side_effect=requests.HTTPError(response=response)) as fetch:
                with self.assertRaises(requests.HTTPError):
                    manual_search('topic:design',1,{})
                self.assertEqual(fetch.call_count,1)

    def test_no_match_and_unknown_page_format(self):
        with patch('source.get',return_value=b'{"items":[]}') as fetch:
            result=manual_search('no-match',1,{})
            self.assertEqual(result['items'],[])
            self.assertEqual(fetch.call_count,1)
        with self.assertRaises(ValueError):parse_search_page(b'<html>no results payload</html>',{},1)
        with self.assertRaises(ValueError):parse_search_page(page(2),{},1)
