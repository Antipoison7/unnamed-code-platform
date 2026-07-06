import eslint from "@eslint/js";
import { jsdoc } from "eslint-plugin-jsdoc";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
	eslint.configs.recommended,
	tseslint.configs.recommendedTypeChecked,
	tseslint.configs.stylisticTypeChecked,
	jsdoc({
		config: "flat/recommended-typescript",
		rules: {
			"jsdoc/require-jsdoc": ["warn", { publicOnly: { ancestorsOnly: true } }],
			"jsdoc/lines-before-block": ["warn"],
		},
	}),
	{
		languageOptions: {
			parserOptions: {
				projectService: true,
			},
		},
		rules: {
			"eqeqeq": ["error", "smart"],
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					args: "all",
					argsIgnorePattern: "^_",
					caughtErrors: "all",
					caughtErrorsIgnorePattern: "^_",
					destructuredArrayIgnorePattern: "^_",
					varsIgnorePattern: "^_",
					ignoreRestSiblings: true,
				},
			],
		},
	},
	{
		basePath: "prisma",
		linterOptions: {
			reportUnusedDisableDirectives: "off",
		},
	},
	[globalIgnores(["docs", ".vitepress"])]
);
