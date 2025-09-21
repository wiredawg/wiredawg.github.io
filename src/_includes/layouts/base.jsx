import React from 'react';

export default function BaseLayout({ title, content }) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/css/debris.css" rel="stylesheet" />
        <link href="/css/simple-sidebar.css" rel="stylesheet" />
      </head>
      <body>
        <div className="d-flex" id="wrapper">
          <div className="border-end bg-white" id="sidebar-wrapper">
            <div className="sidebar-heading">The Tin Can Report</div>
            <div className="list-group list-group-flush">
              <a className="list-group-item list-group-item-action list-group-item-light p-3" href="/">Home</a>
              <a className="list-group-item list-group-item-action list-group-item-light p-3" href="/about/">About</a>
              <a className="list-group-item list-group-item-action list-group-item-light p-3" href="/coding/">Coding</a>
              <a className="list-group-item list-group-item-action list-group-item-light p-3" href="/rosary/">Rosary</a>
              <a className="list-group-item list-group-item-action list-group-item-light p-3" href="/stations_workout/">Stations</a>
            </div>
          </div>
          <div id="page-content-wrapper">
            <div className="container-fluid">
              <div dangerouslySetInnerHTML={{ __html: content }} />
            </div>
          </div>
        </div>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
      </body>
    </html>
  );
}
