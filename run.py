#!/usr/bin/env python3
"""
Entry point for orale-un-cafe
"""

from app import app

if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 5017))
    app.run(host='0.0.0.0', port=port, debug=True)
