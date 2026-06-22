Set shell = CreateObject("WScript.Shell")
shell.CurrentDirectory = "D:\codex\zs-design-site"
shell.Run "D:\codex\nodejs\node.exe D:\codex\zs-design-site\serve-static.cjs", 0, False
