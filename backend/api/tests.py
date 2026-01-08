from django.test import TestCase

# Create your tests here.

from django.core.cache import cache
from .services import search_github

class GitHubSearchCacheTest(TestCase):

    def setUp(self):
        cache.clear()

    def test_cache_behavior(self):
        data1, cached1 = search_github("users", "octocat")
        self.assertFalse(cached1)

        data2, cached2 = search_github("users", "octocat")
        self.assertTrue(cached2)

        self.assertEqual(data1, data2)
