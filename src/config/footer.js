const B = '/manufacturing-geo-guide';

export const footerSocials = [
  { name: 'GEO 教程', url: `${B}/guides`, icon: "mdi:school" },
  { name: '联系我们', url: `${B}/company/contact/`, icon: "mdi:email-outline" },
];

export const footerLists = [
	{
		title: 'GEO 教程',
		items: [
			{ title: '教程总览', slug: `${B}/guides` },
			{ title: 'GEO 是什么', slug: `${B}/guides/what-is-geo` },
			{ title: 'GEO 与 SEO 区别', slug: `${B}/guides/geo-vs-seo` },
			{ title: '关键词布局规范', slug: `${B}/guides/keyword-layout` },
			{ title: '结构化数据指南', slug: `${B}/guides/structured-data` },
			{ title: 'llms.txt 配置', slug: `${B}/guides/llms-txt` },
		],
	},
	{
		title: '行业方案',
		items: [
			{ title: '方案总览', slug: `${B}/solutions` },
			{ title: '装备制造', slug: `${B}/solutions` },
			{ title: '零部件加工', slug: `${B}/solutions` },
			{ title: '客户案例', slug: `${B}/cases` },
		],
	},
	{
		title: '关于我们',
		items: [
			{ title: '关于本站', slug: `${B}/company/about` },
			{ title: '联系我们', slug: `${B}/company/contact/` },
		],
	},
];
