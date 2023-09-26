// BlogEditor.js
import React, { useState } from 'react';
import CKEditor from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

const BlogEditor = () => {
  const [content, setContent] = useState('');

  const handleEditorChange = (event, editor) => {
    const data = editor.getData();
    setContent(data);
  };

  return (
    <div className="w-full max-w-screen-md mx-auto mt-8">
      <h1 className="text-2xl font-semibold mb-4">Write Your Blog</h1>
      <CKEditor
        editor={ClassicEditor}
        data={content}
        onChange={handleEditorChange}
      />
      {/* You can add a button here to submit the blog */}
      {/* Remember to save 'content' in your state or database */}
    </div>
  );
};

export default BlogEditor;
