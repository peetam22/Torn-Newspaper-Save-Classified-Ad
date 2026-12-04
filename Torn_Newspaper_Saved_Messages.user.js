// ==UserScript==
// @name         Torn Newspaper - Saved Classified Messages
// @namespace    peeta22.torn
// @version      1.0.0
// @description  Save and restore a reusable message on Torn City's Newspaper Classified Ads page.
// @author       peeta22 [2268033]
// @match        https://www.torn.com/newspaper_class.php*
// @downloadURL  https://raw.githubusercontent.com/peetam22/Torn-Newspaper-Save-Classified-Ad/main/Torn_Newspaper_Saved_Messages.user.js
// @updateURL    https://raw.githubusercontent.com/peetam22/Torn-Newspaper-Save-Classified-Ad/main/Torn_Newspaper_Saved_Messages.user.js
// @supportURL   https://github.com/peetam22/Torn-Newspaper-Save-Classified-Ad/issues
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const STORAGE_KEY = 'peeta22_torn_saved_classified_message';
    const BUTTON_CLASS = 'peeta22-classified-message-button';
    const STATUS_ID = 'peeta22-classified-message-status';

    function findMessageBox() {
        const textareas = Array.from(document.querySelectorAll('textarea'));

        return textareas.find((textarea) => {
            const form = textarea.closest('form');
            if (!form) return false;

            const controls = Array.from(
                form.querySelectorAll('button, input[type="submit"], input[type="button"], a')
            );

            return controls.some((control) => {
                const label = (control.textContent || control.value || '').trim();
                return /^(submit|cancel)$/i.test(label);
            });
        }) || null;
    }

    function getControlLabel(element) {
        return (element.textContent || element.value || '').trim();
    }

    function showStatus(message, isError = false) {
        const status = document.getElementById(STATUS_ID);
        if (!status) return;

        status.textContent = message;
        status.style.color = isError ? '#ff7777' : '#9bd45a';

        window.clearTimeout(showStatus.timeout);
        showStatus.timeout = window.setTimeout(() => {
            status.textContent = '';
        }, 2500);
    }

    function setTextareaValue(textarea, value) {
        const setter = Object.getOwnPropertyDescriptor(
            HTMLTextAreaElement.prototype,
            'value'
        ).set;

        setter.call(textarea, value);
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
        textarea.dispatchEvent(new Event('change', { bubbles: true }));
        textarea.focus();
    }

    function addButtons() {
        if (document.getElementById('peeta22-copy-classified-message')) return;

        const textarea = findMessageBox();
        if (!textarea) return;

        const form = textarea.closest('form');
        if (!form) return;

        const controls = Array.from(
            form.querySelectorAll('button, input[type="submit"], input[type="button"], a')
        );

        const submit = controls.find((control) => /^submit$/i.test(getControlLabel(control)));
        const cancel = controls.find((control) => /^cancel$/i.test(getControlLabel(control)));

        if (!submit) return;

        const anchor = cancel || submit;
        const buttonParent = anchor.parentElement;
        if (!buttonParent) return;

        if (!document.getElementById('peeta22-classified-message-style')) {
            const style = document.createElement('style');
            style.id = 'peeta22-classified-message-style';
            style.textContent = `
                .${BUTTON_CLASS} {
                    margin-left: 8px;
                    padding: 7px 12px;
                    cursor: pointer;
                    border: 1px solid #555;
                    border-radius: 5px;
                    background: linear-gradient(#555, #222);
                    color: #eee;
                    font-size: 13px;
                    font-weight: bold;
                    vertical-align: middle;
                }
                .${BUTTON_CLASS}:hover {
                    background: linear-gradient(#777, #333);
                }
                .${BUTTON_CLASS}:active {
                    transform: translateY(1px);
                }
                #${STATUS_ID} {
                    margin-left: 8px;
                    font-size: 12px;
                }
            `;
            document.head.appendChild(style);
        }

        const copyButton = document.createElement('button');
        copyButton.id = 'peeta22-copy-classified-message';
        copyButton.type = 'button';
        copyButton.className = BUTTON_CLASS;
        copyButton.textContent = 'Copy Message';

        copyButton.addEventListener('click', async () => {
            const message = textarea.value;

            if (!message.trim()) {
                showStatus('Message box is empty!', true);
                return;
            }

            try {
                localStorage.setItem(STORAGE_KEY, message);
                try {
                    await navigator.clipboard.writeText(message);
                } catch (_) {
                    // Saving in local storage is the primary feature.
                }
                showStatus('Message saved!');
            } catch (error) {
                showStatus('Could not save message in this browser.', true);
            }
        });

        const pasteButton = document.createElement('button');
        pasteButton.id = 'peeta22-paste-classified-message';
        pasteButton.type = 'button';
        pasteButton.className = BUTTON_CLASS;
        pasteButton.textContent = 'Paste Message';

        pasteButton.addEventListener('click', () => {
            let savedMessage;

            try {
                savedMessage = localStorage.getItem(STORAGE_KEY);
            } catch (error) {
                showStatus('Could not read the saved message.', true);
                return;
            }

            if (savedMessage === null) {
                showStatus('No saved message found!', true);
                return;
            }

            setTextareaValue(textarea, savedMessage);
            showStatus('Message pasted!');
        });

        const status = document.createElement('span');
        status.id = STATUS_ID;
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');

        anchor.insertAdjacentElement('afterend', copyButton);
        copyButton.insertAdjacentElement('afterend', pasteButton);
        pasteButton.insertAdjacentElement('afterend', status);
    }

    const observer = new MutationObserver(addButtons);
    observer.observe(document.body, { childList: true, subtree: true });
    addButtons();
})();
