from rest_framework import serializers

class SearchSerializer(serializers.Serializer):
    type = serializers.ChoiceField(choices=['users', 'repositories'])
    text = serializers.CharField(min_length=3)
