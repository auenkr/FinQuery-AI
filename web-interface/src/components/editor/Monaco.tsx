import 'monaco-sql-languages/esm/languages/pgsql/pgsql.contribution';
import { SqlEditor } from 'react-sql-editor';

export function MonacoEditor() {
  // const editorRef = useRef<HTMLDivElement>(null)
  // useEffect(() => {
  //   setupLanguageFeatures(LanguageIdEnum.PG, {
  //     completionItems: {
  //       enable: true,
  //       triggerCharacters: [' ', '.'],
  //     }
  //   });
  //
  //   if (!editorRef.current) return;
  //
  //   editor.create(editorRef.current, {
  //     value: 'select * from tb_test',
  //     language: LanguageIdEnum.PG // languageId
  //   });
  // }, [])
  // return (
  //   <div>
  //     <p>Monaco Editor</p>
  //     <div ref={editorRef} id='monaco-sql-editor'></div>
  //   </div>
  // )
  return (
    <SqlEditor
      title="Sql Editor"
      width="auto"
      height="300px"
      isShowHeader={true}
      onChange={data => {
        console.log(data);
      }}
    // validatorConfig={{
    //   maxSqlNum: 1,
    // validators: READ_VALIDATORS,
    // }}
    />
  )
}
