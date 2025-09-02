export default class StringUtil {
  /**
   * Get value of param in URL
   */
  public static getStringInUrl(urlString: string, param: string): string | null {
    const url = new URL(urlString);
    return new URLSearchParams(url.search).get(param);
  }

  /**
   * Format string by {0}, {1}, ...
   */
  public static formatString(str: string, ...replaceValue: string[]): string {
    return replaceValue.reduce((acc, val, i) => acc.split(`{${i}}`).join(val), str);
  }

  /**
   * Format string by {key}
   */
  public static formatStringValue(str: string, replaceValue: Record<string, any>): string {
    return Object.entries(replaceValue).reduce((acc, [key, val]) => acc.split(`{${key}}`).join(String(val)), str);
  }

  /**
   * Replace all occurrences
   */
  public static replaceAll(str: string, searchValue: string, replaceValue: string): string {
    return str.replace(new RegExp(searchValue, 'g'), replaceValue);
  }

  /**
   * Random alphanumeric string
   */
  public static randomAlphanumericString(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({length}, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  }

  /**
   * Random numeric string
   */
  public static randomNumberString(length: number): string {
    const chars = '0123456789';
    return Array.from({length}, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  }
}
