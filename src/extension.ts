// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";
import * as espree from "@typescript-eslint/typescript-estree";

export function activate(context: vscode.ExtensionContext) {
	console.log("로딩중");
	const onSave = vscode.workspace.onWillSaveTextDocument((e) => {
		const parsingData = espree.parse(e.document.getText().toString(), {
			comment: true,
			loc: true,
		});
		console.log(parsingData);
	});

	const disposable = vscode.commands.registerCommand(
		"korean-naming.helloWorld",
		() => {
			vscode.window.showInformationMessage("Hello World from koreanNaming!");
		},
	);
	context.subscriptions.push(onSave);
	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
