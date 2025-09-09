import { marked } from 'marked';

/**
 * 加载并解析Markdown文件
 * @param {string} fileName - markdown文件名
 * @returns {Promise<string>} - 解析后的HTML内容
 */
export async function loadMarkdown(fileName) {
  try {
    // 使用fetch加载markdown文件
    const response = await fetch(`/webtemplate/home/markdown/${fileName}`);
    if (!response.ok) {
      throw new Error(`Failed to load markdown file: ${fileName}`);
    }
    const markdownText = await response.text();
    return marked(markdownText);
  } catch (error) {
    console.error('Error loading markdown:', error);
    return '<p>无法加载内容</p>';
  }
}
