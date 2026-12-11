$ErrorActionPreference = 'Stop'
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$serverSource = @'
using System;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;

public static class LysLocalStaticServerV257
{
    public static void Start(string root, int preferredPort)
    {
        string siteRoot = Path.GetFullPath(root).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        TcpListener listener = null;
        int port = preferredPort;
        for (int attempt = 0; attempt < 30; attempt++, port++)
        {
            try
            {
                listener = new TcpListener(IPAddress.Loopback, port);
                listener.Start(64);
                break;
            }
            catch (SocketException)
            {
                if (listener != null) listener.Stop();
                listener = null;
            }
        }
        if (listener == null) throw new InvalidOperationException("Aucun port local disponible entre 8765 et 8794.");

        string url = "http://127.0.0.1:" + port + "/index.html#video";
        Console.WriteLine("");
        Console.WriteLine("LYS est accessible ici : " + url);
        Console.WriteLine("Le lecteur YouTube utilise maintenant une vraie origine HTTP locale.");
        Console.WriteLine("Laissez cette fenetre ouverte pendant votre navigation.");
        Console.WriteLine("Pour arreter le serveur, fermez cette fenetre ou faites Ctrl+C.");
        try
        {
            Process.Start(new ProcessStartInfo { FileName = url, UseShellExecute = true });
        }
        catch
        {
            Console.WriteLine("Ouvrez manuellement cette adresse dans votre navigateur : " + url);
        }

        while (true)
        {
            TcpClient client = listener.AcceptTcpClient();
            ThreadPool.QueueUserWorkItem(delegate(object state)
            {
                HandleClient((TcpClient)state, siteRoot);
            }, client);
        }
    }

    private static void HandleClient(TcpClient client, string root)
    {
        using (client)
        {
            try
            {
                client.ReceiveTimeout = 10000;
                client.SendTimeout = 20000;
                NetworkStream stream = client.GetStream();
                StreamReader reader = new StreamReader(stream, Encoding.ASCII, false, 4096, true);
                string requestLine = reader.ReadLine();
                if (String.IsNullOrWhiteSpace(requestLine)) return;
                string[] requestParts = requestLine.Split(' ');
                if (requestParts.Length < 2) { WriteText(stream, 400, "Bad Request", "Requete invalide."); return; }
                string method = requestParts[0].ToUpperInvariant();
                string target = requestParts[1];
                string headerLine;
                while (!String.IsNullOrEmpty(headerLine = reader.ReadLine())) { }
                if (method != "GET" && method != "HEAD") { WriteText(stream, 405, "Method Not Allowed", "Methode non autorisee."); return; }

                Uri requestUri;
                try { requestUri = new Uri("http://127.0.0.1" + target); }
                catch { WriteText(stream, 400, "Bad Request", "Adresse invalide."); return; }

                string relative = Uri.UnescapeDataString(requestUri.AbsolutePath).TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
                if (String.IsNullOrEmpty(relative)) relative = "index.html";
                string fullPath = Path.GetFullPath(Path.Combine(root, relative));
                string rootPrefix = root + Path.DirectorySeparatorChar;
                if (!fullPath.Equals(root, StringComparison.OrdinalIgnoreCase) && !fullPath.StartsWith(rootPrefix, StringComparison.OrdinalIgnoreCase))
                {
                    WriteText(stream, 403, "Forbidden", "Acces refuse.");
                    return;
                }
                if (Directory.Exists(fullPath)) fullPath = Path.Combine(fullPath, "index.html");
                if (!File.Exists(fullPath)) { WriteText(stream, 404, "Not Found", "Fichier introuvable."); return; }

                byte[] body = File.ReadAllBytes(fullPath);
                string mime = GetMimeType(fullPath);
                string responseHeader = "HTTP/1.1 200 OK\r\n" +
                    "Content-Type: " + mime + "\r\n" +
                    "Content-Length: " + body.Length + "\r\n" +
                    "Connection: close\r\n" +
                    "Cache-Control: no-cache\r\n" +
                    "Referrer-Policy: strict-origin-when-cross-origin\r\n" +
                    "X-Content-Type-Options: nosniff\r\n\r\n";
                byte[] header = Encoding.ASCII.GetBytes(responseHeader);
                stream.Write(header, 0, header.Length);
                if (method != "HEAD") stream.Write(body, 0, body.Length);
                stream.Flush();
            }
            catch
            {
                try { WriteText(client.GetStream(), 500, "Internal Server Error", "Erreur du serveur local."); } catch { }
            }
        }
    }

    private static string GetMimeType(string path)
    {
        switch (Path.GetExtension(path).ToLowerInvariant())
        {
            case ".html": case ".htm": return "text/html; charset=utf-8";
            case ".css": return "text/css; charset=utf-8";
            case ".js": return "application/javascript; charset=utf-8";
            case ".json": return "application/json; charset=utf-8";
            case ".geojson": return "application/geo+json; charset=utf-8";
            case ".webmanifest": return "application/manifest+json; charset=utf-8";
            case ".txt": return "text/plain; charset=utf-8";
            case ".xml": return "application/xml; charset=utf-8";
            case ".svg": return "image/svg+xml";
            case ".png": return "image/png";
            case ".jpg": case ".jpeg": return "image/jpeg";
            case ".webp": return "image/webp";
            case ".gif": return "image/gif";
            case ".ico": return "image/x-icon";
            case ".avif": return "image/avif";
            case ".woff": return "font/woff";
            case ".woff2": return "font/woff2";
            case ".ttf": return "font/ttf";
            case ".pdf": return "application/pdf";
            case ".mp3": return "audio/mpeg";
            case ".mp4": return "video/mp4";
            case ".webm": return "video/webm";
            default: return "application/octet-stream";
        }
    }

    private static void WriteText(NetworkStream stream, int status, string reason, string message)
    {
        byte[] body = Encoding.UTF8.GetBytes(message);
        string headerText = "HTTP/1.1 " + status + " " + reason + "\r\n" +
            "Content-Type: text/plain; charset=utf-8\r\n" +
            "Content-Length: " + body.Length + "\r\n" +
            "Connection: close\r\n" +
            "Referrer-Policy: strict-origin-when-cross-origin\r\n\r\n";
        byte[] header = Encoding.ASCII.GetBytes(headerText);
        stream.Write(header, 0, header.Length);
        stream.Write(body, 0, body.Length);
        stream.Flush();
    }
}
'@

Add-Type -TypeDefinition $serverSource -Language CSharp
[LysLocalStaticServerV257]::Start($root, 8765)
