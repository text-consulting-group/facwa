---
title: {{ .Title | jsonify | safeHTML }}
description: {{ partial "seo/page-description.html" . | jsonify | safeHTML }}
---

{{ .RawContent }}
{{- with .Params.shotlist }}

## Shot list

{{ . }}
{{- end }}
