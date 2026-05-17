document.addEventListener("DOMContentLoaded", async () => {
  const paginaAtual = window.location.pathname;

  const formLoginAdmin = document.getElementById("formLoginAdmin");
  const mensagemLoginAdmin = document.getElementById("mensagemLoginAdmin");
  const btnSairAdmin = document.getElementById("btnSairAdmin");

  const formProdutoAdmin = document.getElementById("formProdutoAdmin");
  const tabelaProdutosAdmin = document.getElementById("tabelaProdutosAdmin");
  const mensagemProdutoAdmin = document.getElementById("mensagemProdutoAdmin");
  const btnAtualizarProdutos = document.getElementById("btnAtualizarProdutos");

  let produtoEditandoId = null;

  async function verificarSessaoAdmin() {
    const { data: sessionData } = await supabaseClient.auth.getSession();

    if (!sessionData.session) {
      window.location.href = "./login.html";
      return null;
    }

    const userId = sessionData.session.user.id;

    const { data: perfil, error } = await supabaseClient
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single();

    if (error || !perfil || perfil.role !== "admin") {
      await supabaseClient.auth.signOut();
      window.location.href = "./login.html";
      return null;
    }

    return sessionData.session.user;
  }

  function gerarSlug(texto) {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
  }

  function textoParaArray(texto) {
    if (!texto.trim()) return [];

    return texto
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "");
  }

  function formatarPrecoAdmin(valor) {
    return Number(valor).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  async function uploadImagensProduto(files, produtoId) {
    const imagensEnviadas = [];

    for (let index = 0; index < files.length; index++) {
      const file = files[index];

      const extensao = file.name.split(".").pop();
      const nomeArquivo = `${crypto.randomUUID()}.${extensao}`;
      const caminhoArquivo = `${produtoId}/${nomeArquivo}`;

      const { error: uploadError } = await supabaseClient.storage
        .from("product-images")
        .upload(caminhoArquivo, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data: publicUrlData } = supabaseClient.storage
        .from("product-images")
        .getPublicUrl(caminhoArquivo);

      imagensEnviadas.push({
        product_id: produtoId,
        image_url: publicUrlData.publicUrl,
        storage_path: caminhoArquivo,
        is_main: index === 0,
        position: index,
      });
    }

    return imagensEnviadas;
  }

  async function salvarImagensProduto(files, produtoId) {
    if (!files || files.length === 0) return null;

    const imagensParaSalvar = await uploadImagensProduto(files, produtoId);

    const { error: imagensError } = await supabaseClient
      .from("product_images")
      .insert(imagensParaSalvar);

    if (imagensError) {
      throw imagensError;
    }

    const imagemPrincipal = imagensParaSalvar.find((imagem) => imagem.is_main);

    if (imagemPrincipal) {
      const { error: capaError } = await supabaseClient
        .from("products")
        .update({
          image_url: imagemPrincipal.image_url,
        })
        .eq("id", produtoId);

      if (capaError) {
        throw capaError;
      }
    }

    return imagensParaSalvar;
  }

  async function carregarResumoDashboard() {
    const totalProdutosAdmin = document.getElementById("totalProdutosAdmin");
    const produtosAtivosAdmin = document.getElementById("produtosAtivosAdmin");
    const cuponsAtivosAdmin = document.getElementById("cuponsAtivosAdmin");

    if (!totalProdutosAdmin || !produtosAtivosAdmin || !cuponsAtivosAdmin) {
      return;
    }

    const { count: totalProdutos } = await supabaseClient
      .from("products")
      .select("*", { count: "exact", head: true });

    const { count: produtosAtivos } = await supabaseClient
      .from("products")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true);

    const { count: cuponsAtivos } = await supabaseClient
      .from("coupons")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true);

    totalProdutosAdmin.textContent = totalProdutos || 0;
    produtosAtivosAdmin.textContent = produtosAtivos || 0;
    cuponsAtivosAdmin.textContent = cuponsAtivos || 0;
  }

  async function carregarProdutosAdmin() {
    if (!tabelaProdutosAdmin) return;

    tabelaProdutosAdmin.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-muted">
          Carregando produtos...
        </td>
      </tr>
    `;

    const { data: produtos, error } = await supabaseClient
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Erro ao carregar produtos:", error);

      tabelaProdutosAdmin.innerHTML = `
        <tr>
          <td colspan="5" class="text-center text-danger">
            Erro ao carregar produtos.
          </td>
        </tr>
      `;
      return;
    }

    if (!produtos || produtos.length === 0) {
      tabelaProdutosAdmin.innerHTML = `
        <tr>
          <td colspan="5" class="text-center text-muted">
            Nenhum produto cadastrado.
          </td>
        </tr>
      `;
      return;
    }

    tabelaProdutosAdmin.innerHTML = produtos
      .map((produto) => {
        return `
          <tr>
            <td>
              <div class="admin-product">
                <img
                  src="${produto.image_url || "../assets/img/logo.png"}"
                  alt="${produto.name}"
                />

                <div>
                  <strong>${produto.name}</strong>
                  <small>${produto.description || "Sem descrição"}</small>
                </div>
              </div>
            </td>

            <td>${produto.category}</td>

            <td>${formatarPrecoAdmin(produto.price)}</td>

            <td>
              <span class="admin-status ${produto.is_active ? "active" : "inactive"}">
                ${produto.is_active ? "Ativo" : "Inativo"}
              </span>
            </td>

            <td class="text-end">
              <button
                class="btn btn-sm btn-outline-primary"
                data-action="editar"
                data-id="${produto.id}"
              >
                Editar
              </button>

              <button
                class="btn btn-sm btn-outline-secondary"
                data-action="status"
                data-id="${produto.id}"
                data-active="${produto.is_active}"
              >
                ${produto.is_active ? "Desativar" : "Ativar"}
              </button>

              <button
                class="btn btn-sm btn-outline-danger"
                data-action="excluir"
                data-id="${produto.id}"
              >
                Excluir
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  async function carregarProdutoParaEdicao(produtoId) {
    const { data: produto, error } = await supabaseClient
      .from("products")
      .select("*")
      .eq("id", produtoId)
      .single();

    if (error || !produto) {
      alert("Erro ao carregar produto para edição.");
      console.error(error);
      return;
    }

    produtoEditandoId = produto.id;

    document.getElementById("produtoNome").value = produto.name || "";
    document.getElementById("produtoPreco").value = produto.price || "";
    document.getElementById("produtoCategoria").value = produto.category || "";

    document.getElementById("produtoTamanhos").value = produto.sizes
      ? produto.sizes.join(", ")
      : "";

    document.getElementById("produtoCores").value = produto.colors
      ? produto.colors.join(", ")
      : "";

    document.getElementById("produtoMaterial").value = produto.material || "";
    document.getElementById("produtoDescricao").value =
      produto.description || "";
    document.getElementById("produtoAtivo").checked = produto.is_active;

    const inputImagens = document.getElementById("produtoImagens");
    if (inputImagens) {
      inputImagens.value = "";
    }

    mensagemProdutoAdmin.textContent =
      "Editando produto. Altere os dados e clique em salvar.";
    mensagemProdutoAdmin.className = "admin-login__message";

    const botaoSubmit = formProdutoAdmin.querySelector("button[type='submit']");
    botaoSubmit.textContent = "Salvar alterações";

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function alternarStatusProduto(produtoId, statusAtual) {
    const { error } = await supabaseClient
      .from("products")
      .update({
        is_active: !statusAtual,
      })
      .eq("id", produtoId);

    if (error) {
      alert("Erro ao alterar status do produto.");
      console.error(error);
      return;
    }

    await carregarProdutosAdmin();
  }

  async function excluirProdutoAdmin(produtoId) {
    const confirmar = confirm("Tem certeza que deseja excluir este produto?");

    if (!confirmar) return;

    const { error } = await supabaseClient
      .from("products")
      .delete()
      .eq("id", produtoId);

    if (error) {
      alert("Erro ao excluir produto.");
      console.error(error);
      return;
    }

    await carregarProdutosAdmin();
  }

  function resetarFormularioProduto() {
    produtoEditandoId = null;

    formProdutoAdmin.reset();
    document.getElementById("produtoAtivo").checked = true;

    const botaoSubmit = formProdutoAdmin.querySelector("button[type='submit']");
    botaoSubmit.textContent = "Cadastrar produto";
  }

  if (formLoginAdmin) {
    formLoginAdmin.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = document.getElementById("emailAdmin").value.trim();
      const senha = document.getElementById("senhaAdmin").value.trim();

      mensagemLoginAdmin.textContent = "Entrando...";
      mensagemLoginAdmin.className = "admin-login__message";

      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password: senha,
      });

      if (error) {
        mensagemLoginAdmin.textContent = "E-mail ou senha inválidos.";
        mensagemLoginAdmin.className = "admin-login__message error";
        return;
      }

      const userId = data.user.id;

      const { data: perfil, error: perfilError } = await supabaseClient
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single();

      if (perfilError || !perfil || perfil.role !== "admin") {
        await supabaseClient.auth.signOut();

        mensagemLoginAdmin.textContent =
          "Este usuário não tem permissão de administrador.";
        mensagemLoginAdmin.className = "admin-login__message error";
        return;
      }

      window.location.href = "./dashboard.html";
    });
  }

  if (paginaAtual.includes("dashboard.html")) {
    await verificarSessaoAdmin();
    await carregarResumoDashboard();
  }

  if (formProdutoAdmin) {
    await verificarSessaoAdmin();
    await carregarProdutosAdmin();

    formProdutoAdmin.addEventListener("submit", async (event) => {
      event.preventDefault();

      const nome = document.getElementById("produtoNome").value.trim();
      const preco = Number(document.getElementById("produtoPreco").value);
      const categoria = document.getElementById("produtoCategoria").value;
      const tamanhos = textoParaArray(
        document.getElementById("produtoTamanhos").value,
      );
      const cores = textoParaArray(
        document.getElementById("produtoCores").value,
      );
      const material = document.getElementById("produtoMaterial").value.trim();
      const imagens = document.getElementById("produtoImagens").files;
      const descricao = document
        .getElementById("produtoDescricao")
        .value.trim();
      const ativo = document.getElementById("produtoAtivo").checked;

      if (!nome || !preco || !categoria) {
        mensagemProdutoAdmin.textContent =
          "Preencha pelo menos nome, preço e categoria.";
        mensagemProdutoAdmin.className = "admin-login__message error";
        return;
      }

      mensagemProdutoAdmin.textContent = produtoEditandoId
        ? "Atualizando produto..."
        : "Cadastrando produto...";
      mensagemProdutoAdmin.className = "admin-login__message";

      let produtoSalvo = null;
      let erroProduto = null;

      if (produtoEditandoId) {
        const resultado = await supabaseClient
          .from("products")
          .update({
            name: nome,
            description: descricao,
            price: preco,
            category: categoria,
            sizes: tamanhos,
            colors: cores,
            material,
            is_active: ativo,
          })
          .eq("id", produtoEditandoId)
          .select()
          .single();

        produtoSalvo = resultado.data;
        erroProduto = resultado.error;
      } else {
        const slugBase = gerarSlug(nome);
        const slug = `${slugBase}-${Date.now()}`;

        const resultado = await supabaseClient
          .from("products")
          .insert({
            name: nome,
            slug,
            description: descricao,
            price: preco,
            category: categoria,
            sizes: tamanhos,
            colors: cores,
            material,
            image_url: null,
            is_active: ativo,
          })
          .select()
          .single();

        produtoSalvo = resultado.data;
        erroProduto = resultado.error;
      }

      if (erroProduto) {
        console.error("Erro ao salvar produto:", erroProduto);

        mensagemProdutoAdmin.textContent = produtoEditandoId
          ? "Erro ao atualizar produto."
          : "Erro ao cadastrar produto.";
        mensagemProdutoAdmin.className = "admin-login__message error";
        return;
      }

      try {
        if (imagens.length > 0) {
          mensagemProdutoAdmin.textContent = "Enviando imagens...";

          await salvarImagensProduto(imagens, produtoSalvo.id);
        }
      } catch (uploadError) {
        console.error("Erro ao salvar imagens:", uploadError);

        const detalheErro =
          uploadError?.message ||
          uploadError?.error_description ||
          uploadError?.code ||
          "Erro desconhecido";

        mensagemProdutoAdmin.textContent = produtoEditandoId
          ? `Produto atualizado, mas houve erro ao enviar as imagens: ${detalheErro}`
          : `Produto cadastrado, mas houve erro ao enviar as imagens: ${detalheErro}`;

        mensagemProdutoAdmin.className = "admin-login__message error";
        return;
      }

      mensagemProdutoAdmin.textContent = produtoEditandoId
        ? "Produto atualizado com sucesso!"
        : "Produto cadastrado com sucesso!";
      mensagemProdutoAdmin.className = "admin-login__message success";

      resetarFormularioProduto();

      await carregarProdutosAdmin();
    });
  }

  if (tabelaProdutosAdmin) {
    tabelaProdutosAdmin.addEventListener("click", async (event) => {
      const botao = event.target.closest("button");

      if (!botao) return;

      const action = botao.dataset.action;
      const produtoId = botao.dataset.id;

      if (!action || !produtoId) return;

      if (action === "editar") {
        await carregarProdutoParaEdicao(produtoId);
      }

      if (action === "status") {
        const statusAtual = botao.dataset.active === "true";
        await alternarStatusProduto(produtoId, statusAtual);
      }

      if (action === "excluir") {
        await excluirProdutoAdmin(produtoId);
      }
    });
  }

  if (btnAtualizarProdutos) {
    btnAtualizarProdutos.addEventListener("click", carregarProdutosAdmin);
  }

  if (btnSairAdmin) {
    btnSairAdmin.addEventListener("click", async () => {
      await supabaseClient.auth.signOut();
      window.location.href = "./login.html";
    });
  }
});
