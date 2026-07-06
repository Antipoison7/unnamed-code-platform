#!/bin/bash

# List of files that should be checked
files=("requirements.md")

for file in "${files[@]}"; do
	awk -F'|' '
	function trim(s) {
		gsub(/^[ \t]+|[ \t]+$/, "", s)
		return s
	}

	/^\|/ {
		if (!in_table) {
			in_table = 1
			table++
			delete seen
			header = 1
		}

		# Skip header separator
		if ($0 ~ /^\|[[:space:]]*[:-]+[-| :]*$/)
			next

		# Skip header row
		if (header) {
			header = 0
			next
		}

		id = trim($2)

		if (++seen[id] > 1)
			printf "%s: duplicate ID \"%s\" in table %d\n",
				   FILENAME, id, table

		next
	}

	{
	in_table = 0
	}
	' "$file"
done
