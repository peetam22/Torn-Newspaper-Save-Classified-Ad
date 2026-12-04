# Torn Newspaper - Save Classified Ad

A Tampermonkey userscript that adds **Copy Message** and **Paste Message** buttons to Torn City's Newspaper Classified Ads page.

## Preview

### Classified ad editor

The Copy Message and Paste Message buttons appear alongside Torn City's existing Submit and Cancel controls.

![Classified ad editor showing Copy Message and Paste Message buttons](images/classified-ad-buttons.webp)

### Message saved

After clicking **Copy Message**, the script confirms that the message has been saved.

![Message saved confirmation](images/message-saved.webp)

### Message pasted

After clicking **Paste Message**, the script confirms that the saved message has been restored to the text box.

![Message pasted confirmation](images/message-pasted.webp)

## Features

- **Copy Message** saves the current classified-ad text in your browser's local storage.
- **Paste Message** restores the saved text into the classified-ad text box.
- The saved message remains available after closing or restarting the browser.
- The script does not submit advertisements automatically.
- Includes Tampermonkey update metadata pointing to this repository.

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Install the script from [Greasy Fork](https://greasyfork.org/) or open `Torn_Newspaper_Saved_Messages.user.js` in this repository and use the Raw view.
3. Approve the installation in Tampermonkey.
4. Visit [Torn City's Newspaper Classified Ads](https://www.torn.com/newspaper_class.php#/p=main).

## Usage

1. Type your advertisement into the classified message box.
2. Select **Copy Message** to save it.
3. On a later visit, select **Paste Message** to restore it.
4. Edit the message as needed and submit it yourself.

Only one message is stored. Selecting **Copy Message** again replaces the previous saved message.

## Storage and privacy

The saved message is stored locally in your browser using `localStorage`. It is not sent to this repository or to an external server. Clearing the site's browser storage may remove the saved message.

## Compatibility

- Torn City: `https://www.torn.com/newspaper_class.php*`
- Userscript manager: Tampermonkey (other compatible managers may work).

## Author

peeta22 [2268033]

## Version history

### 1.0.0
- Initial release.
- Added Copy Message and Paste Message buttons.
- Added browser-local message persistence.
