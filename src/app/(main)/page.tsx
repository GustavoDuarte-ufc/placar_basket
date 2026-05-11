import FormCadastro from "@/components/FormCadastro";

export default function Home() {
  return (
    <div>
      <div className="row">
        <div className="col">
          <FormCadastro time="casa" />
        </div>
        <div className="col">
          <FormCadastro time="visitante" />
        </div>
      </div>
    </div>
  )
}